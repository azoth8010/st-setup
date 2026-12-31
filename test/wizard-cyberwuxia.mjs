// 赛博武侠 st-setup 离线单测（5 页翻页 + 剪影联动 + 势力/城/区简介 + 6 档境界 + 科技/无门派功法）
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

import { 配置, 组装玩家载荷, 计算境界, 计算上限 } from '../cards/cyberwuxia/config.js';
import { 模板, 模板版本 } from '../cards/cyberwuxia/templates.js';
import { 势力列表, 城市列表, 开场选项, 流派模板, 境界档位, 装备池, 义体池, 道具池, 功法池, 在场角色池 } from '../cards/cyberwuxia/presets.js';
import { 挂载赛博武侠界面 } from '../cards/cyberwuxia/ui.js';
import { 校验配置 } from '../src/config.js';
import { 填玩家段, 校验固定键, 写入Initvar } from '../src/initvar-write.js';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
let pass = 0;
let fail = 0;

function test(name, fn) {
  try { fn(); pass += 1; console.log('  ✓ ' + name); }
  catch (e) { fail += 1; console.error('  ✗ ' + name + ' -> ' + (e?.message || e)); }
}
async function testAsync(name, fn) {
  try { await fn(); pass += 1; console.log('  ✓ ' + name); }
  catch (e) { fail += 1; console.error('  ✗ ' + name + ' -> ' + (e?.message || e)); }
}

test('配置满足 st-setup 引擎 校验配置 契约', () => {
  校验配置(配置);
  assert.equal(配置.卡名, '赛博武侠');
  assert.deepEqual(配置.锚点, ['preset-1', 'preset-2', 'preset-3', 'custom']);
  assert.ok(模板版本);
});

test('预制池完整：custom 置顶 / 6 档境界 / 科技 5 门+无门派 5 门 / 势力与城市区域简介', () => {
  assert.equal(开场选项[0].id, 'custom', '01 自定义开场必须排第一');
  assert.equal(开场选项.length, 4);
  assert.equal(境界档位.length, 6, '应覆盖全部 6 个境界');
  assert.equal(城市列表.length, 10);
  assert.ok(城市列表.every((c) => c.desc && Array.isArray(c.areas) && c.areas.length >= 2 && c.areas.every((a) => a.name && a.desc)));
  assert.ok(势力列表.length >= 20 && 势力列表.every((f) => f.name && f.desc));
  assert.deepEqual(流派模板.map((s) => s.id), ['武道', '科技', '混合']);
  assert.ok(装备池.武器.length >= 6 && 装备池.防具.length >= 4 && 装备池.饰品.length >= 4);
  assert.deepEqual(Object.keys(义体池).sort(), ['四肢', '感官', '神经', '躯干']);
  assert.ok(道具池.length >= 9);
  assert.ok(功法池.filter((s) => s.style === '科技').length >= 5, '科技功法应含新增芯片战技');
  assert.ok(功法池.filter((s) => s.unaffiliated).length >= 5, '应含无门派通用功法');
  assert.equal(在场角色池.length, 22);
});

test('4 套模板均可通过白名单写入、派生与固定键验收', () => {
  for (const key of 配置.锚点) {
    const tree = JSON.parse(JSON.stringify(模板[key]));
    const 玩家段 = 组装玩家载荷({
      originId: key,
      name: '林青崖',
      gender: '男',
      origin: tree.玩家.档案.出身,
      faction: tree.玩家.档案.所属势力,
      city: '霓渊市',
      stats: { 力量: 120, 敏捷: 150, 内力: 110, 体质: 130, 精神: 140 },
      credits: 1500,
      load: 10,
      equip: { 武器: '高频震动刃（精良）', 防具: null, 饰品: '护心玉佩（普通）' },
      cyber: { 神经: null, 躯干: null, 四肢: null, 感官: '二手光学义眼（基础）' },
      skills: ['高频斩击算法', '吐纳引气诀'],
      items: { 止血散: 2, 散热冷却剂: 1 },
      npcs: ['沈焰'],
    });
    填玩家段(tree, 玩家段, 配置.initvar.白名单);
    配置.initvar.派生(tree, 玩家段);
    校验固定键(tree, 配置);
    配置.initvar.额外验收(tree);

    assert.equal(tree.玩家.派生.战力值, 130);
    assert.equal(tree.玩家.派生.境界, 计算境界(130));
    assert.equal(tree.玩家.派生.最大生命, 计算上限(130));
    assert.equal(tree.玩家.功法.sk_1.流派, '科技');
    assert.equal(tree.玩家.功法.sk_2.流派, '武道');
    assert.deepEqual(tree.在场, ['沈焰']);
  }
});

test('5 页翻页、日夜切换、第 1 页环境检测、第 2 页剪影、第 3 页范围与 6 档、第 4 页无截断、第 5 页大头像与简介', () => {
  function mkNode(tag = 'div') {
    const n = {
      tagName: tag.toUpperCase(), className: '', _text: '', value: '', type: '', checked: false, disabled: false,
      children: [], parentNode: null, style: { setProperty(k, v) { this[k] = v; } }, _attrs: {}, _ev: {}, _html: '',
      setAttribute(k, v) { this._attrs[k] = String(v); },
      getAttribute(k) { return this._attrs[k]; },
      appendChild(c) { c.parentNode = this; this.children.push(c); return c; },
      removeChild(c) { this.children = this.children.filter((x) => x !== c); },
      addEventListener(t, fn) { (this._ev[t] = this._ev[t] || []).push(fn); },
      dispatchEvent(ev) { (this._ev[ev?.type] || []).forEach((fn) => fn(ev)); },
      querySelector(sel) { return this.querySelectorAll(sel)[0] || null; },
      querySelectorAll(sel) {
        const out = [];
        const walk = (x) => {
          for (const c of x.children || []) {
            if (sel.startsWith('.') && String(c.className || '').split(/\s+/).includes(sel.slice(1))) out.push(c);
            else if (/^[a-z]+$/i.test(sel) && c.tagName === sel.toUpperCase()) out.push(c);
            else if (sel.startsWith('[') && sel.endsWith(']') && c._attrs) {
              const m = /^\[([^=\]]+)(?:="([^"]*)")?\]$/.exec(sel);
              if (m && (m[2] !== undefined ? c._attrs[m[1]] === m[2] : c._attrs[m[1]] !== undefined)) out.push(c);
            }
            walk(c);
          }
        };
        walk(this);
        return out;
      },
      get innerHTML() { return this._html; },
      set innerHTML(v) { this._html = String(v); if (v === '') { this.children = []; this._text = ''; } },
    };
    Object.defineProperty(n, 'textContent', {
      get() { return this._text !== '' ? this._text : this.children.map((c) => c.textContent || '').join(''); },
      set(v) { this._text = String(v); if (v === '') this.children = []; },
    });
    return n;
  }
  const allTxt = (n) => (n._text || '') + ' ' + (n.children || []).map(allTxt).join(' ');
  const head = mkNode('head');
  const container = mkNode('div');
  const fakeDoc = {
    head,
    createElement: mkNode,
    createTextNode: (t) => ({ _text: String(t), textContent: String(t), children: [] }),
    getElementById: (id) => (head.children.find((c) => c.id === id) || null),
  };

  const h = 挂载赛博武侠界面(container, { 文档: fakeDoc, 预览: true, 资产基址: '/mock/' });
  assert.equal(h.获取当前步(), 1);
  const p1Txt = allTxt(container);
  assert.ok(p1Txt.includes('五步建档 · 随时查阅卷宗'));
  assert.ok(!p1Txt.includes('日夜双刊'));
  assert.ok(!p1Txt.includes('50/80 过载红线'));
  assert.ok(p1Txt.includes('提示词模板'));
  assert.ok(p1Txt.includes('API 配置提醒'));
  assert.ok(p1Txt.includes('素纸日间'));

  h.设主题('paper');
  assert.equal(container.children[0].getAttribute('data-theme'), 'paper');
  h.设主题('ink');

  h.切步(2);
  const sil1 = container.querySelector('.cwx-su-sil-img');
  assert.ok(sil1 && sil1.getAttribute('data-silhouette') === 'silhouette-female.webp');
  assert.ok(container.querySelector('.cwx-su-brief'), '第 2 页应显示势力一句话简介');
  const p2Txt = allTxt(container);
  assert.ok(p2Txt.includes('外貌 / 性格与背景补充'));
  const nameInp = container.querySelectorAll('input').find((x) => x.placeholder === '请输入主角姓名');
  assert.ok(nameInp, '姓名输入框应去掉人名示例');

  h.切步(3);
  assert.equal(container.querySelectorAll('[data-tier]').length, 6);
  assert.ok(allTxt(container).includes('0 ~ 9999'));

  h.切步(4);
  assert.ok(container.querySelector('[data-skill-filter="无门派"]'));
  assert.ok(allTxt(container).includes('高频斩击算法'));
  assert.ok(allTxt(container).includes('吐纳引气诀'));

  h.切步(5);
  const ops = container.querySelectorAll('.cwx-su-op');
  assert.equal(ops.length, 4);
  assert.equal(ops[0].getAttribute('data-origin'), 'custom');
  assert.ok(container.querySelectorAll('.cwx-su-brief').length >= 2, '第 5 页应显示城市与区域一句话简介');
  assert.ok(allTxt(container).includes('完成建档 · 生成自定义首幕'));
  assert.ok(!allTxt(container).includes('按当前默认直开'));
  assert.ok(container.querySelectorAll('.cwx-su-npc-ava').length >= 2);
  const css = head.children[0].textContent;
  assert.ok(css.includes('width:84px;height:84px'));
  assert.ok(css.includes('minmax(min(220px,100%),1fr)'));
  assert.ok(!css.includes('text-overflow:ellipsis'));
  assert.ok(!css.includes('scrollbar-width:thin'));
  h.销毁();
});

await testAsync('模拟写入Initvar 完成扫书/备份/写入/重载校验闭环', async () => {
  const book = {
    name: 'cyberwuxia-wb',
    entries: [{ uid: 1, comment: '[initvar]初始变量', content: '<initvar>\n{}\n</initvar>', constant: true, disable: true }],
  };
  let lastWritten = '';
  let reloadedStat = null;
  globalThis.getAllLorebooks = async () => [book.name];
  globalThis.getCharLorebooks = () => ({ primary: book.name, additional: [] });
  globalThis.getLorebookEntries = async () => book.entries.map((e) => ({ ...e }));
  globalThis.getWorldbook = async () => book.entries.map((e) => ({ ...e }));
  globalThis.setLorebookEntries = async (_n, arr) => { book.entries = arr; };
  globalThis.createLorebookEntries = async (_n, arr) => {
    const next = arr.map((e, i) => ({ ...e, uid: 10 + i }));
    book.entries.push(...next);
    if (next[0]?.content) lastWritten = next[0].content;
  };
  globalThis.createWorldbookEntries = async (_n, arr) => {
    const next = arr.map((e, i) => ({ ...e, uid: 10 + i, comment: e.name || e.comment }));
    book.entries.push(...next);
    if (next[0]?.content) lastWritten = next[0].content;
  };
  globalThis.deleteLorebookEntries = async (_n, uids) => {
    book.entries = book.entries.filter((e) => !uids.includes(e.uid));
  };
  globalThis.deleteWorldbookEntries = async (_n, pred) => {
    book.entries = book.entries.filter((e) => (typeof pred === 'function' ? !pred(e) : true));
  };
  globalThis.getLastMessageId = () => 0;
  globalThis.getVariables = () => ({ stat_data: reloadedStat || {} });
  globalThis.replaceVariables = async (d) => { reloadedStat = d.stat_data; };
  globalThis.insertOrAssignVariables = async () => {};
  globalThis.Mvu = {
    async reloadInitVar(data) {
      const npcs = {};
      if (lastWritten.includes('沈焰:')) npcs['沈焰'] = {};
      data.stat_data = { 人物: npcs };
      reloadedStat = data.stat_data;
      return true;
    },
  };
  const 玩家段 = 组装玩家载荷({
    originId: 'preset-1',
    name: '林青崖',
    gender: '男',
    stats: { 力量: 70, 敏捷: 80, 内力: 60, 体质: 70, 精神: 75 },
    npcs: ['沈焰'],
  });
  const res = await 写入Initvar({ 模板: 模板['preset-1'], 玩家: 玩家段, 配置 });
  assert.ok(res.字节数 > 200);
  assert.equal(res.重载.一致, true);
  delete globalThis.Mvu;
});

test('dist/cyberwuxia.bundle.js 与 dist/manifest.json 完整性与 SHA-256 校验', () => {
  const mf = JSON.parse(fs.readFileSync(path.join(ROOT, 'dist', 'manifest.json'), 'utf8'));
  const art = mf.artifacts.cyberwuxia;
  const buf = fs.readFileSync(path.join(ROOT, art.file));
  const sha = crypto.createHash('sha256').update(buf).digest('hex');
  assert.equal(buf.length, art.bytes);
  assert.equal(sha, art.sha256);
  assert.ok(mf.artifacts.manfan);
});

console.log(`\n[赛博武侠 st-setup 单测] 通过 ${pass}，失败 ${fail}`);
if (fail > 0) process.exit(1);
