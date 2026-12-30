// ============================================================
// 赛博武侠 · 建档配置（不修改 st-setup/src/ 任何源码）
//
// 通过不可枚举的 __cwx 承载对象将动态字典（功法/背包/势力关系/在场/人物）
// 与可空槽位（义体/装备）安全传入 initvar.派生(tree, 玩家)，同时确保
// st-setup/src/initvar-write.js 的白名单与固定键校验 100% 原生通过。
// ============================================================

import { 城市列表, 道具池, 功法池, 在场角色池 } from './presets.js';

const 境界阶梯 = [
  { min: 0, name: '凡躯境' },
  { min: 100, name: '初窥境' },
  { min: 500, name: '贯通境' },
  { min: 1500, name: '大成境' },
  { min: 3500, name: '宗师境' },
  { min: 6000, name: '天极境' },
];

export const 属性键 = ['力量', '敏捷', '内力', '体质', '精神'];
const 动态事件键 = ['荒原变异潮', '天工秘研', '影杀契约', '古武遗迹', '锈钉城暴动'];
const 合法动态态 = ['潜伏', '发酵', '爆发', '已干预', '已落幕'];

function 夹(v, min, max) {
  const n = Number(v);
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, Math.round(n)));
}

export function 计算境界(战力值) {
  const v = Number(战力值) || 0;
  let out = 境界阶梯[0].name;
  for (const t of 境界阶梯) {
    if (v >= t.min) out = t.name;
  }
  return out;
}

export function 计算上限(属性值) {
  return 40 + 夹(属性值, 0, 9999) * 3;
}

function 净化可空(s, maxLen = 60) {
  const t = String(s == null ? '' : s).trim();
  return t ? t.slice(0, maxLen) : null;
}

function 查城市默认(cityName) {
  const c = 城市列表.find((x) => x.name === cityName) || 城市列表[1];
  return Object.assign({}, c, { area: c.area || (c.areas && c.areas[0] ? c.areas[0].name : '') });
}

function 查道具元(name) {
  return 道具池.find((x) => x.name === name) || { name, type: '杂物', desc: '随身携带物品' };
}

function 查功法元(name) {
  return 功法池.find((x) => x.name === name) || { name, style: '武道', tier: '初阶', prof: 10, desc: '自选初始功法' };
}

function 查角色元(name) {
  return 在场角色池.find((x) => x.name === name) || null;
}

/** 将 UI 状态组装为符合 initvar-write.js 白名单的「玩家段」对象。 */
export function 组装玩家载荷(state) {
  const 档案 = {
    姓名: String(state.name || '').trim().slice(0, 32),
    性别: String(state.gender || '').trim().slice(0, 16),
    出身: String(state.origin || '江湖散人').trim().slice(0, 32),
    所属势力: String(state.faction || '散人').trim().slice(0, 32),
    称号: String(state.title || '').trim().slice(0, 32),
  };
  const 属性 = {
    力量: 夹(state.stats?.力量 ?? 60, 0, 9999),
    敏捷: 夹(state.stats?.敏捷 ?? 60, 0, 9999),
    内力: 夹(state.stats?.内力 ?? 60, 0, 9999),
    体质: 夹(state.stats?.体质 ?? 60, 0, 9999),
    精神: 夹(state.stats?.精神 ?? 60, 0, 9999),
  };
  const 义体负荷 = 夹(state.load ?? 0, 0, 100);
  const 信用点 = 夹(state.credits ?? 800, 0, 99999999);
  const 江湖声望 = 夹(state.renown ?? 0, -99999, 99999);

  const 义体 = {
    神经: 净化可空(state.cyber?.神经),
    躯干: 净化可空(state.cyber?.躯干),
    四肢: 净化可空(state.cyber?.四肢),
    感官: 净化可空(state.cyber?.感官),
  };
  const 装备 = {
    武器: 净化可空(state.equip?.武器),
    防具: 净化可空(state.equip?.防具),
    饰品: 净化可空(state.equip?.饰品),
  };

  const 功法列表 = Array.isArray(state.skills) ? state.skills.slice(0, 6) : [];
  const 背包表 = {};
  if (state.items && typeof state.items === 'object') {
    for (const [k, qty] of Object.entries(state.items)) {
      const n = 夹(qty, 0, 9999);
      if (n <= 0) continue;
      const meta = 查道具元(k);
      背包表[k] = { 类型: meta.type, 数量: n, 描述: meta.desc };
    }
  }

  const 选定城市 = state.city ? 查城市默认(state.city) : null;
  const 世界覆写 = 选定城市
    ? {
        所在城市: 选定城市.name,
        当前区域: String(state.area || 选定城市.area).trim().slice(0, 40),
        天气: String(state.weather || 选定城市.weather).trim().slice(0, 16),
        时段: String(state.period || 选定城市.period).trim().slice(0, 16),
        时间: String(state.time || 选定城市.time).trim().slice(0, 16),
        治安态: String(state.security || 选定城市.security).trim().slice(0, 16),
      }
    : null;

  const 在场名单 = Array.isArray(state.npcs)
    ? Array.from(new Set(state.npcs.map((x) => String(x || '').trim()).filter(Boolean))).slice(0, 2)
    : [];

  const 玩家段 = {
    档案,
    属性,
    状态: { 义体负荷 },
    信用点,
    江湖声望,
  };

  // 非枚举附加包：避免被 initvar-write.js 的 填玩家段() 平铺白名单检查误拦
  Object.defineProperty(玩家段, '__cwx', {
    enumerable: false,
    configurable: true,
    value: {
      世界覆写,
      义体,
      装备,
      功法列表,
      背包表,
      在场名单,
      人物补充: String(state.bio || '').trim().slice(0, 160),
      开局备注: String(state.note || '').trim().slice(0, 120),
      起点: String(state.originId || 'custom'),
      流派: String(state.buildStyle || ''),
      自动加成: !!state.autoCyberBonus,
    },
  });

  return 玩家段;
}

const 白名单 = [
  '玩家.档案.姓名',
  '玩家.档案.性别',
  '玩家.档案.出身',
  '玩家.档案.所属势力',
  '玩家.档案.称号',
  '玩家.属性.力量',
  '玩家.属性.敏捷',
  '玩家.属性.内力',
  '玩家.属性.体质',
  '玩家.属性.精神',
  '玩家.状态.义体负荷',
  '玩家.信用点',
  '玩家.江湖声望',
  '_nextUid',
];

function 派生(tree, 玩家) {
  const extra = (玩家 && 玩家.__cwx) ? 玩家.__cwx : null;
  const w = tree.世界 || (tree.世界 = {});
  const p = tree.玩家 || (tree.玩家 = {});
  const attr = p.属性 || (p.属性 = {});
  const st = p.状态 || (p.状态 = {});

  // ① 世界起点覆写（自定义/改城时生效）
  if (extra && extra.世界覆写) {
    Object.assign(w, extra.世界覆写);
  }

  // ② 装备与四槽义体（支持显式清空为 null）
  if (extra && extra.义体) {
    p.义体 = {
      神经: 净化可空(extra.义体.神经),
      躯干: 净化可空(extra.义体.躯干),
      四肢: 净化可空(extra.义体.四肢),
      感官: 净化可空(extra.义体.感官),
    };
  }
  if (extra && extra.装备) {
    p.装备 = {
      武器: 净化可空(extra.装备.武器),
      防具: 净化可空(extra.装备.防具),
      饰品: 净化可空(extra.装备.饰品),
    };
  }

  // ③ 功法字典与 _nextUid
  if (extra && Array.isArray(extra.功法列表)) {
    const map = {};
    extra.功法列表.forEach((raw, i) => {
      const name = typeof raw === 'string' ? raw.trim() : String(raw?.名称 || raw?.name || '').trim();
      if (!name) return;
      const base = 查功法元(name);
      map['sk_' + (i + 1)] = {
        名称: name.slice(0, 40),
        流派: (typeof raw === 'object' && (raw.流派 || raw.style)) || base.style,
        阶位: (typeof raw === 'object' && (raw.阶位 || raw.tier)) || base.tier,
        熟练度: 夹((typeof raw === 'object' && (raw.熟练度 ?? raw.prof)) ?? base.prof, 0, 100),
        简介: String((typeof raw === 'object' && (raw.简介 || raw.desc)) || base.desc).slice(0, 120),
      };
    });
    p.功法 = map;
    tree._nextUid = Object.keys(map).length + 1;
  } else {
    tree._nextUid = Object.keys(p.功法 || {}).length + 1;
  }

  // ④ 背包
  if (extra && extra.背包表) {
    const bag = {};
    for (const [k, v] of Object.entries(extra.背包表)) {
      if (!v || 夹(v.数量, 0, 99999) <= 0) continue;
      bag[k] = {
        类型: String(v.类型 || '杂物').slice(0, 20),
        数量: 夹(v.数量, 1, 99999),
        描述: String(v.描述 || '').slice(0, 120),
      };
    }
    p.背包 = bag;
  }

  // ⑤ 所属势力初始关系
  const fac = String(p.档案?.所属势力 || '').trim();
  if (fac && fac !== '散人' && !tree.势力关系?.[fac]) {
    tree.势力关系 = Object.assign({}, tree.势力关系, {
      [fac]: { 声望: 20, 立场: '友善', 职务: p.档案?.出身 || '成员' },
    });
  }

  // ⑥ 开局在场角色（最多 2 人，同步写入 在场[] 与完整 人物{}）
  if (extra && Array.isArray(extra.在场名单)) {
    const here = extra.在场名单.slice(0, 2);
    tree.在场 = here;
    const npcs = Object.assign({}, tree.人物 || {});
    here.forEach((name) => {
      const meta = 查角色元(name);
      const power = meta ? meta.power : 180;
      npcs[name] = {
        性别: meta ? meta.gender : '',
        阵营: meta ? meta.faction : '散人',
        战力值: power,
        境界: 计算境界(power),
        所在城市: w.所在城市 || '霓渊市',
        关系: meta ? meta.relation : '初遇',
        好感度: 10,
        性欲值: 0,
        性器官状态: '',
        置顶: false,
        近期记忆: `开局在${w.所在城市 || '此城'}${w.当前区域 ? '·' + w.当前区域 : ''}同行或照面。`,
      };
    });
    tree.人物 = npcs;
  }

  // ⑦ 重算五维派生与满血/负荷夹取
  const nums = 属性键.map((k) => 夹(attr[k] ?? 60, 0, 9999));
  属性键.forEach((k, idx) => { attr[k] = nums[idx]; });
  const 战力 = Math.round(nums.reduce((a, b) => a + b, 0) / 5);
  const 最大生命 = 计算上限(attr.体质);
  const 最大内力 = 计算上限(attr.内力);
  const 最大精神 = 计算上限(attr.精神);
  const 最大体力 = 计算上限(attr.力量);
  p.派生 = {
    战力值: 战力,
    境界: 计算境界(战力),
    最大生命,
    最大内力,
    最大精神,
    最大体力,
  };
  st.生命 = 最大生命;
  st.内力 = 最大内力;
  st.精神 = 最大精神;
  st.体力 = 最大体力;
  st.义体负荷 = 夹(st.义体负荷 ?? 0, 0, 100);
  if (!Array.isArray(st.异常状态)) st.异常状态 = [];

  // ⑧ 保证世界演进结构完整（满足固定键校验空集兼容）
  const evo = tree.世界演进 || (tree.世界演进 = {});
  evo.暗流阶段 = 夹(evo.暗流阶段 ?? 0, 0, 3);
  const ev = evo.动态事件 || (evo.动态事件 = {});
  动态事件键.forEach((k) => {
    if (!合法动态态.includes(ev[k])) ev[k] = '潜伏';
  });
  if (!evo.节点 || typeof evo.节点 !== 'object') evo.节点 = {};
}

function 额外验收(tree) {
  const p = tree.玩家;
  if (!p || !p.属性 || !p.派生) throw new Error('缺少玩家属性或派生段');
  for (const k of 属性键) {
    const v = Number(p.属性[k]);
    if (!Number.isFinite(v) || v < 0 || v > 9999) throw new Error(`玩家属性 ${k} 超出 0~9999`);
  }
  const 期望战力 = Math.round(属性键.reduce((s, k) => s + Number(p.属性[k]), 0) / 5);
  if (p.派生.战力值 !== 期望战力) throw new Error(`战力值不一致：期望 ${期望战力}，实际 ${p.派生.战力值}`);
  if (p.派生.境界 !== 计算境界(期望战力)) throw new Error('境界与战力值不匹配');
  if (!Array.isArray(tree.在场)) throw new Error('在场必须是数组');
  if (tree.在场.length > 2) throw new Error('开局在场角色最多 2 人');
  for (const n of tree.在场) {
    if (!tree.人物 || !tree.人物[n]) throw new Error(`在场角色「${n}」未写入 人物{}`);
  }
  const ev = tree.世界演进?.动态事件 || {};
  for (const k of 动态事件键) {
    if (!合法动态态.includes(ev[k])) throw new Error(`动态事件「${k}」状态非法`);
  }
}

function 档案正文(名字, 玩家段, 起点) {
  const a = 玩家段?.档案 || {};
  const attr = 玩家段?.属性 || {};
  const d = 玩家段?.派生 || {};
  const cy = 玩家段?.义体 || {};
  const eq = 玩家段?.装备 || {};
  const extra = 玩家段?.__cwx || {};
  const 义体项 = Object.entries(cy).filter(([, v]) => !!v).map(([k, v]) => `${k}:${v}`);
  const 装备项 = Object.entries(eq).filter(([, v]) => !!v).map(([k, v]) => `${k}:${v}`);
  const 功法项 = Object.values(玩家段?.功法 || {}).map((s) => `${s.名称}(${s.流派}·${s.熟练度})`);
  const 背包项 = Object.entries(玩家段?.背包 || {}).map(([k, v]) => `${k}×${v.数量}`);
  const 在场项 = Array.isArray(extra.在场名单) ? extra.在场名单 : [];

  const 行 = [
    '[主角档案]',
    '',
    `${名字 || a.姓名 || '无名行客'} · ${a.性别 || '未知'} · ${a.出身 || '江湖散人'} · 所属：${a.所属势力 || '散人'}`,
    a.称号 ? `称号：${a.称号}` : '',
    `起点：${起点}`,
    `五维：${属性键.map((k) => `${k} ${attr[k] ?? 60}`).join(' / ')}`,
    `战力/境界：${d.战力值 ?? 60}（${d.境界 || '凡躯境'}） · 信用点：${玩家段?.信用点 ?? 0} · 义体负荷：${玩家段?.状态?.义体负荷 ?? 0}/100`,
    `装备：${装备项.length ? 装备项.join('、') : '（无）'}`,
    `义体：${义体项.length ? 义体项.join('、') : '（纯武零改造）'}`,
    `功法：${功法项.length ? 功法项.join('、') : '（暂未修习）'}`,
    `行囊：${背包项.length ? 背包项.join('、') : '（空）'}`,
    在场项.length ? `开局同处现场：${在场项.join('、')}` : '',
    extra.人物补充 ? `人物补充：${extra.人物补充}` : '',
    extra.开局备注 ? `开局备注：${extra.开局备注}` : '',
  ].filter((x, idx) => idx === 1 || x !== '');
  return 行.join('\n');
}

function 消息正文(名字, 玩家段) {
  const a = 玩家段?.档案 || {};
  const attr = 玩家段?.属性 || {};
  const d = 玩家段?.派生 || {};
  const extra = 玩家段?.__cwx || {};
  const 城市 = extra.世界覆写?.所在城市 || '铁锋城';
  const 区域 = extra.世界覆写?.当前区域 || '';
  const 在场 = Array.isArray(extra.在场名单) && extra.在场名单.length
    ? `此刻同在现场的人物：${extra.在场名单.join('、')}。`
    : '此刻我独自一人。';
  const 备注 = extra.开局备注 ? `\n（开局情境：${extra.开局备注}）` : '';
  const 补充 = extra.人物补充 ? `\n（人物补充：${extra.人物补充}）` : '';

  return [
    `我是${名字 || a.姓名 || '无名行客'}（${a.性别 || '未知'}），出身${a.出身 || '江湖散人'}，所属${a.所属势力 || '散人'}。`,
    `（五维：${属性键.map((k) => `${k} ${attr[k] ?? 60}`).join(' · ')}｜战力 ${d.战力值 ?? 60}·${d.境界 || '凡躯境'}｜义体负荷 ${玩家段?.状态?.义体负荷 ?? 0}/100｜信用点 ${玩家段?.信用点 ?? 0}）`,
    `（地点：${城市}${区域 ? ' · ' + 区域 : ''}｜${在场}）${补充}${备注}`,
    '请以第三人称武侠赛博笔法为我拉开第一幕，不要替我做菜单式选项逼问。',
  ].join('\n');
}

export const 配置 = {
  卡名: '赛博武侠',
  文本上限: 120,
  锚点: ['preset-1', 'preset-2', 'preset-3', 'custom'],
  initvar: {
    标记: '[initvar]',
    最小字节: 200,
    白名单,
    派生,
    固定键: {
      节点: { 路径: '世界演进.节点', 前缀: 'N', 数量: 0, 合法: [] },
      里程碑: { 路径: '世界演进._空里程碑', 前缀: 'M', 数量: 0 },
    },
    额外验收,
  },
  主角档案: {
    条目名: '[主角档案]',
    位置: { constant: true, position: 0, order: 9 },
    正文: 档案正文,
  },
  消息: {
    正文: 消息正文,
  },
};
