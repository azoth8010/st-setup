// ============================================================
// 世界书操作（共用）
//
// initvar 与主角档案都要「先摘牌、再新建、再清理」，两处逻辑一样，
// 所以抽到这里，避免两份实现各自跑偏。
//
// 摘牌的意义：条目改名成不含标记的名字，对读取方立刻不可见，
// 但它还在书里——新建失败时把名字改回去就恢复，不会出现「零条目」窗口。
// ============================================================

export async function 列书() {
  const out = [];
  try {
    const s = await getLorebookSettings();
    (s?.selected_global_lorebooks || []).forEach((n) => out.push(n));
  } catch (e) { /* 没有全局书也能继续 */ }
  try {
    const t = await getCharLorebooks();
    if (t?.primary) out.push(t.primary);
    if (t?.additional) out.push(...t.additional);
  } catch (e) {
    throw new Error('读不到角色绑定的世界书：' + (e?.message || e));
  }
  return [...new Set(out.filter(Boolean))];
}

/** 扫所有书，按判定函数收集条目。返回 { 书们, 命中: [{书, 条目, 名}] } */
export async function 扫条目(判定) {
  const 书们 = await 列书();
  const 命中 = [];
  for (const 书 of 书们) {
    let entries = [];
    try { entries = await getLorebookEntries(书); } catch (e) { continue; }
    for (const e of entries || []) {
      const 名 = String(e?.comment ?? e?.name ?? '');
      if (判定(名, e)) 命中.push({ 书, 条目: e, 名 });
    }
  }
  return { 书们, 命中 };
}

export async function 删条目(书, 名) {
  await deleteWorldbookEntries(书, (e) => String(e?.comment ?? e?.name ?? '') === 名);
}

export async function 改条目名(书, uid, 新名) {
  if (typeof setLorebookEntries !== 'function') return false;
  try {
    await setLorebookEntries(书, [{ uid: Number(uid), comment: 新名 }]);
    return true;
  } catch (e) {
    console.warn('[建档] 改条目名失败', e);
    return false;
  }
}

const 保留字段 = ['comment', 'name', 'key', 'keys', 'keysecondary', 'constant', 'type', 'strategy', 'enabled', 'selective',
  'selectiveLogic', 'order', 'position', 'depth', 'role', 'probability',
  'useProbability', 'disable', 'recursion', 'excludeRecursion', 'preventRecursion',
  'delayUntilRecursion', 'group', 'groupOverride', 'groupWeight', 'scanDepth',
  'caseSensitive', 'matchWholeWords', 'useGroupScoring', 'sticky', 'cooldown', 'delay'];

const 位置映射 = {
  0: 'before_character_definition',
  1: 'after_character_definition',
  2: 'before_example_messages',
  3: 'after_example_messages',
  4: 'at_depth',
  5: 'before_author_note',
  6: 'after_author_note',
};
const 角色映射 = { 0: 'system', 1: 'user', 2: 'assistant' };
const 次逻辑映射 = { 0: 'and_any', 1: 'not_all', 2: 'not_any', 3: 'and_all' };

function 转新版条目(旧条目, 缺省, 强制, 内容, 名) {
  const 合 = {};
  保留字段.forEach((k) => { if (旧条目 && 旧条目[k] !== undefined) 合[k] = 旧条目[k]; });
  Object.keys(缺省 || {}).forEach((k) => { if (合[k] === undefined) 合[k] = 缺省[k]; });
  Object.assign(合, 强制 || {});

  // 旧条目优先；新建时用缺省.comment，再退到调用方给的「名」
  const 条目名 = 旧条目?.comment ?? 旧条目?.name ?? 缺省?.comment ?? 名;
  const 启用 = 合.enabled !== undefined
    ? Boolean(合.enabled)
    : (合.disable !== undefined ? !合.disable : true);

  let position;
  if (合.position && typeof 合.position === 'object') {
    position = { ...合.position };
    if (position.order === undefined && 合.order !== undefined) position.order = Number(合.order);
  } else {
    const type = typeof 合.position === 'string'
      ? 合.position
      : (位置映射[Number(合.position)] || 'before_character_definition');
    position = { type, order: 合.order !== undefined ? Number(合.order) : 100 };
    if (type === 'at_depth') {
      position.depth = 合.depth !== undefined ? Number(合.depth) : 4;
      position.role = typeof 合.role === 'string' ? 合.role : (角色映射[Number(合.role)] || 'system');
    }
  }

  const 强制常驻 = 强制 && (强制.constant === true || 强制.type === 'constant' || 强制.strategy?.type === 'constant');
  const 强制绿灯 = 强制 && (强制.constant === false || 强制.type === 'selective' || 强制.strategy?.type === 'selective');
  let strategy;
  if (合.strategy && typeof 合.strategy === 'object' && !强制常驻 && !强制绿灯) {
    strategy = { ...合.strategy };
  } else {
    const 主键 = Array.isArray(合.key) ? 合.key : (Array.isArray(合.keys) ? 合.keys : (Array.isArray(合.strategy?.keys) ? 合.strategy.keys : []));
    const 次键 = Array.isArray(合.keysecondary) ? 合.keysecondary : (Array.isArray(合.strategy?.keys_secondary?.keys) ? 合.strategy.keys_secondary.keys : []);
    const 常驻 = 强制常驻
      ? true
      : (强制绿灯 ? false : (合.constant === true || 合.type === 'constant' || 合.strategy?.type === 'constant'));
    const 策略类型 = 常驻 ? 'constant' : (合.type === 'vectorized' ? 'vectorized' : 'selective');
    strategy = {
      type: 策略类型,
      keys: 主键,
      keys_secondary: {
        logic: typeof 合.selectiveLogic === 'string'
          ? 合.selectiveLogic
          : (次逻辑映射[Number(合.selectiveLogic)] || 合.strategy?.keys_secondary?.logic || 'and_any'),
        keys: 次键,
      },
      scan_depth: (合.scanDepth === null || 合.scanDepth === undefined)
        ? (合.strategy?.scan_depth ?? 'same_as_global')
        : Number(合.scanDepth),
    };
  }

  const 入递归 = 合.excludeRecursion ?? 合.exclude_recursion ?? 合.recursion?.prevent_incoming ?? true;
  const 出递归 = 合.preventRecursion ?? 合.prevent_recursion ?? 合.recursion?.prevent_outgoing ?? true;
  const 延递归 = 合.delayUntilRecursion ?? 合.delay_until_recursion ?? 合.recursion?.delay_until ?? false;

  return {
    name: 条目名,
    enabled: 启用,
    content: 内容,
    strategy,
    position,
    probability: 合.probability !== undefined ? Number(合.probability) : 100,
    recursion: {
      prevent_incoming: Boolean(入递归),
      prevent_outgoing: Boolean(出递归),
      delay_until: 延递归 ? (延递归 === true ? 1 : Number(延递归)) : null,
    },
  };
}

export async function 建条目(书, 旧条目, 内容, 缺省 = {}, 名 = '', 强制 = {}) {
  // JS-Slash-Runner createWorldbookEntries 认 WorldbookEntry 嵌套格式；
  // 传旧版平铺字段（disable/position:0/order）会被忽略并回退到 at_depth/4/100/enabled:true
  const 新 = 转新版条目(旧条目, 缺省, 强制, 内容, 名);
  await createWorldbookEntries(书, [新], { render: 'immediate' });
  return 新.name;
}

/**
 * 摘牌式替换：把旧条目改名摘牌 → 建新条目 → 成功后删掉摘牌那条。
 * 失败时删掉可能建了一半的新条目，把旧名字改回去。
 *
 * @returns {Promise<{书:string, 条目名:string, 字节数:number}>}
 */
export async function 摘牌写入({ 书, 旧条目, 名, 正文, 缺省, 强制 = {} }) {
  const 临时名 = 旧条目 ? ('旧备份-' + Date.now() + '-' + Math.floor(Math.random() * 1000)) : null;
  const 可改名 = 旧条目 ? await 改条目名(书, 旧条目.uid, 临时名) : false;

  try {
    if (旧条目 && !可改名) await 删条目(书, 名);   // 不支持改名时的退路
    await 建条目(书, 旧条目, 正文, 缺省, 名, 强制);
  } catch (e) {
    try { await 删条目(书, 名); } catch (_) {}
    try {
      if (可改名) await 改条目名(书, 旧条目.uid, 名);
      else if (旧条目) await 建条目(书, 旧条目, 旧条目.content || '', 缺省, 名, 强制);
    } catch (_) {}
    throw new Error('写入「' + 名 + '」失败：' + (e?.message || e));
  }

  if (可改名) {
    try { await 删条目(书, 临时名); }
    catch (e) { console.warn('[建档] 旧条目清理失败，可手动删除：' + 临时名); }
  }
  return { 书, 条目名: 名, 字节数: 正文.length };
}
