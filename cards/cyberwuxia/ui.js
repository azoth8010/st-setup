// ============================================================
// 赛博武侠 · v8 双主题 5 页翻页建档向导 UI
//   第 1 页：玩法说明与环境检测
//   第 2 页：主角档案（含实时男/女水墨剪影 + 所属势力简介）
//   第 3 页：修行流派与五维数值（全部 6 档境界 + 0~9999 范围说明）
//   第 4 页：外置装备、四槽义体、功法（含科技/无门派）与道具（窄屏不溢出）
//   第 5 页：开场方式（01 自定义开场置顶）+ 城市/区域简介 + 大头像在场角色
// ============================================================

import {
  剪影文件,
  势力列表,
  城市列表,
  开场选项,
  流派模板,
  境界档位,
  装备池,
  义体池,
  道具池,
  功法池,
  在场角色池,
  势力色表,
  资产多源前缀,
} from './presets.js';
import { 属性键, 计算境界, 计算上限, 组装玩家载荷 } from './config.js';
import { 模板 } from './templates.js';

const STYLE_ID = 'cwx-setup-style-v9';
const LS_THEME = 'cwx:theme';

const 步骤表 = [
  { idx: 1, label: '01 说明与检测' },
  { idx: 2, label: '02 主角档案' },
  { idx: 3, label: '03 流派数值' },
  { idx: 4, label: '04 配装功法' },
  { idx: 5, label: '05 开场在场' },
];

const CSS = `
.cwx-su{
  --bg:#0b1014;--bg-2:#10171d;--bg-3:#151f27;--top:#070a0d;
  --ink:#eef1ef;--ink-2:#b6c2c7;--ink-3:#7f9098;
  --line:rgba(238,241,239,.16);--line-strong:rgba(238,241,239,.34);
  --lime:#c6ff29;--lime-ink:#0b1014;--cyan:#00b7b7;--red:#e5252a;--amber:#f59e0b;
  --field-bg:#070a0d;--ok:#c6ff29;--warn:#f59e0b;
  --sans:"Microsoft YaHei","PingFang SC","Noto Sans SC",sans-serif;
  --mono:"Cascadia Mono","Consolas","Microsoft YaHei","PingFang SC",sans-serif;
  background:var(--bg);color:var(--ink);border:1px solid var(--line-strong);
  font:13px/1.55 var(--sans);position:relative;overflow:hidden;
  box-sizing:border-box;text-align:left;min-width:0;max-width:100%;
}
.cwx-su[data-theme="paper"]{
  --bg:#f5f3ed;--bg-2:#ebe8df;--bg-3:#ffffff;--top:#111417;
  --ink:#14171a;--ink-2:#384046;--ink-3:#5d676f;
  --line:rgba(20,23,26,.16);--line-strong:rgba(20,23,26,.34);
  --lime:#14171a;--lime-ink:#c6ff29;--cyan:#007d7d;--red:#cf1f2a;--amber:#b45309;
  --field-bg:#ffffff;--ok:#007d7d;--warn:#b45309;
}
.cwx-su *,.cwx-su *::before,.cwx-su *::after{box-sizing:border-box}

/* 顶栏 */
.cwx-su-hd{
  display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;
  padding:10px 14px;background:var(--top);color:#eef1ef;border-bottom:1px solid rgba(238,241,239,.14);
}
.cwx-su-brand{display:flex;align-items:center;gap:10px;min-width:0}
.cwx-su-badge{
  display:inline-flex;align-items:center;justify-content:center;
  padding:2px 8px;background:#c6ff29;color:#0b1014;
  font:700 12px/1.3 var(--mono);letter-spacing:.08em;white-space:nowrap;
}
.cwx-su-title{font:700 15px/1.2 var(--sans);letter-spacing:.05em;color:#eef1ef}
.cwx-su-hd-right{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.cwx-su-step-txt{font:400 12px/1.2 var(--mono);color:#9fb0b8}
.cwx-su-theme{
  appearance:none;cursor:pointer;padding:4px 10px;min-height:28px;
  border:1px solid rgba(238,241,239,.28);background:transparent;color:#eef1ef;
  font:700 12px/1 var(--sans);border-radius:0;
}
.cwx-su-theme:hover{border-color:#c6ff29;color:#c6ff29}

/* 5 步导航条 */
.cwx-su-steps{
  display:grid;grid-template-columns:repeat(5,minmax(0,1fr));
  background:var(--bg-2);border-bottom:1px solid var(--line-strong);
}
.cwx-su-step{
  appearance:none;cursor:pointer;border:0;border-right:1px solid var(--line);
  background:transparent;color:var(--ink-3);
  padding:9px 6px;font:700 12px/1.25 var(--sans);text-align:center;
  border-radius:0;transition:background .12s,color .12s;position:relative;
}
.cwx-su-step:last-child{border-right:0}
.cwx-su-step:hover{color:var(--ink);background:var(--bg-3)}
.cwx-su-step.is-on{background:#c6ff29;color:#0b1014}
.cwx-su-step.is-on::after{content:"";position:absolute;left:0;right:0;bottom:0;height:2px;background:#e5252a}
.cwx-su-step.is-done{color:var(--ink-2)}

/* 内容区：无双层固定高滚动嵌套，简洁舒适 */
.cwx-su-body{
  padding:14px;display:flex;flex-direction:column;gap:12px;min-height:430px;min-width:0;max-width:100%;
}
.cwx-su-sec{border:1px solid var(--line);background:var(--bg-2);padding:12px;min-width:0;max-width:100%}
.cwx-su-sec-h{
  display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;
  margin-bottom:10px;padding-bottom:6px;border-bottom:1px solid var(--line);
}
.cwx-su-sec-t{display:flex;align-items:center;gap:7px;font:700 13px/1.3 var(--sans);letter-spacing:.04em}
.cwx-su-sec-t::before{content:"";width:10px;height:2px;background:var(--red);display:inline-block}
.cwx-su-hint{font:400 12px/1.4 var(--sans);color:var(--ink-3)}
.cwx-su-brief{
  margin-top:4px;padding:6px 9px;background:var(--bg-3);border-left:2px solid var(--cyan);
  font:400 12px/1.45 var(--sans);color:var(--ink-2);word-break:break-word;
}

/* 第 1 页：说明与环境检测 */
.cwx-su-intro-list{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.cwx-su-intro-card{border:1px solid var(--line);background:var(--bg-3);padding:11px 12px;display:flex;flex-direction:column;gap:5px}
.cwx-su-intro-card b{font:700 13px/1.3 var(--sans);color:var(--ink)}
.cwx-su-intro-card span{font:400 12px/1.55 var(--sans);color:var(--ink-2)}
.cwx-su-env-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.cwx-su-env-item{
  border:1px solid var(--line);background:var(--bg-3);padding:10px 12px;
  display:flex;align-items:flex-start;justify-content:space-between;gap:10px;
}
.cwx-su-env-item b{display:block;font:700 13px/1.3 var(--sans)}
.cwx-su-env-item small{display:block;font:400 12px/1.4 var(--sans);color:var(--ink-3);margin-top:2px}
.cwx-su-tag{
  padding:2px 8px;font:700 12px/1.3 var(--mono);white-space:nowrap;flex-shrink:0;
  border:1px solid var(--ok);color:var(--ok);
}
.cwx-su-tag.is-warn{border-color:var(--warn);color:var(--warn)}

/* 第 2 页：主角档案 + 实时剪影预览（拉宽后左右等高无大片留白） */
.cwx-su-profile-wrap{display:grid;grid-template-columns:minmax(0,1fr) 268px;gap:12px;align-items:stretch}
.cwx-su-profile-left{display:flex;flex-direction:column;gap:10px;min-width:0}
.cwx-su-bio-field{flex:1 1 auto;display:flex;flex-direction:column;gap:4px;min-width:0}
.cwx-su-bio-field textarea{flex:1 1 auto;min-height:76px}
.cwx-su-sil-card{
  position:relative;min-height:340px;height:100%;background:#070a0d;color:#eef1ef;
  border:1px solid var(--line-strong);overflow:hidden;
  display:flex;flex-direction:column;justify-content:space-between;padding:12px;
}
.cwx-su-sil-img{
  position:absolute;inset:0;width:100%;height:100%;object-fit:cover;
  object-position:56% 18%;opacity:.9;pointer-events:none;z-index:1;
}
.cwx-su-sil-img.is-female{
  object-position:60% 20%;
  transform:scale(1.03) translateY(-1.5%);
  transform-origin:58% 65%;
}
.cwx-su-sil-vig{
  position:absolute;inset:0;z-index:2;pointer-events:none;
  background:linear-gradient(180deg,rgba(7,10,13,.82) 0%,rgba(7,10,13,.08) 22%,rgba(7,10,13,0) 58%,rgba(7,10,13,.88) 100%);
}
.cwx-su-sil-slash{
  position:absolute;inset:0;z-index:3;pointer-events:none;
  background:linear-gradient(128deg,transparent 49.4%,rgba(229,37,42,.88) 49.7%,rgba(229,37,42,.88) 50.1%,transparent 50.4%);
  opacity:.72;
}
.cwx-su-sil-top,.cwx-su-sil-bot{position:relative;z-index:4}
.cwx-su-sil-kicker{font:700 12px/1.2 var(--mono);color:#c6ff29;letter-spacing:.08em}
.cwx-su-sil-name{font:700 24px/1.2 var(--sans);color:#eef1ef;margin-top:4px;word-break:break-word}
.cwx-su-sil-meta{font:400 12px/1.4 var(--sans);color:#b6c2c7;margin-top:3px}
.cwx-su-sil-ph{
  position:relative;z-index:4;text-align:center;color:#9fb0b8;font:400 12px/1.4 var(--sans);
  padding:8px;background:rgba(7,10,13,.7);border:1px dashed rgba(238,241,239,.28);display:none;
}

/* 通用表单栅格 */
.cwx-su-grid-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.cwx-su-grid-3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.cwx-su-grid-4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.cwx-su-grid-5{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}
.cwx-su-field{display:flex;flex-direction:column;gap:4px;min-width:0}
.cwx-su-field label{font:700 12px/1.25 var(--sans);color:var(--ink-2)}
.cwx-su input[type="text"],.cwx-su input[type="number"],.cwx-su select,.cwx-su textarea{
  width:100%;min-height:36px;padding:6px 8px;
  border:1px solid var(--line-strong);background:var(--field-bg);color:var(--ink);
  font:13px/1.4 var(--sans);border-radius:0;outline:none;
}
.cwx-su textarea{min-height:66px;resize:vertical}
.cwx-su input:focus,.cwx-su select:focus,.cwx-su textarea:focus{border-color:var(--cyan)}
.cwx-su-row{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.cwx-su-chip{
  appearance:none;cursor:pointer;padding:5px 10px;min-height:30px;
  border:1px solid var(--line-strong);background:var(--bg-3);color:var(--ink-2);
  font:400 12px/1.25 var(--sans);border-radius:0;white-space:normal;text-align:left;
}
.cwx-su-chip:hover{border-color:var(--ink);color:var(--ink)}
.cwx-su-chip.is-on{background:#c6ff29;border-color:#c6ff29;color:#0b1014;font-weight:700}
.cwx-su-chip.is-alt.is-on{background:var(--cyan);border-color:var(--cyan);color:#ffffff;font-weight:700}

/* 流派与境界 */
.cwx-su-styles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-bottom:10px}
.cwx-su-style-card{
  appearance:none;text-align:left;cursor:pointer;padding:9px 10px;
  border:1px solid var(--line);background:var(--bg-3);color:var(--ink);
  display:flex;flex-direction:column;gap:4px;font:12px/1.45 var(--sans);
}
.cwx-su-style-card:hover{border-color:var(--cyan)}
.cwx-su-style-card.is-on{border-color:var(--cyan);background:rgba(0,183,183,.10)}
.cwx-su-style-card b{font:700 13px/1.3 var(--sans)}
.cwx-su-style-card span{color:var(--ink-3)}
.cwx-su-tiers{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px;margin-bottom:10px}
.cwx-su-derived{
  display:flex;align-items:center;gap:14px;flex-wrap:wrap;
  margin-top:10px;padding:8px 10px;background:var(--bg-3);border:1px solid var(--line);
  font:400 12px/1.45 var(--mono);color:var(--ink-2);
}
.cwx-su-derived b{color:var(--ok);font-weight:700}
.cwx-su-derived .is-warn{color:var(--red)}

/* 道具列表（彻底防止超窄屏溢出/截断） */
.cwx-su-items{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(220px,100%),1fr));gap:8px;min-width:0;max-width:100%}
.cwx-su-item{
  display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;
  padding:8px 10px;border:1px solid var(--line);background:var(--bg-3);min-width:0;max-width:100%;overflow:hidden;
}
.cwx-su-item-meta{flex:1 1 0;min-width:0;overflow-wrap:anywhere;word-break:break-word}
.cwx-su-item-meta b{display:block;font:700 12px/1.35 var(--sans);color:var(--ink);overflow-wrap:anywhere;word-break:break-word}
.cwx-su-item-meta small{display:block;font:400 12px/1.4 var(--sans);color:var(--ink-3);white-space:normal;overflow-wrap:anywhere;word-break:break-word;margin-top:2px}
.cwx-su-qty{display:inline-flex;align-items:center;gap:4px;flex-shrink:0}
.cwx-su-qty button{
  width:26px;height:26px;padding:0;border:1px solid var(--line-strong);
  background:var(--field-bg);color:var(--ink);cursor:pointer;font:700 14px/1 var(--mono);
}
.cwx-su-qty span{min-width:20px;text-align:center;font:700 12px/1 var(--mono)}

/* 第 5 页：开场卡片 */
.cwx-su-openings{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.cwx-su-op{
  appearance:none;text-align:left;cursor:pointer;padding:10px;
  border:1px solid var(--line);background:var(--bg-3);color:var(--ink);
  display:flex;flex-direction:column;gap:4px;font:12px/1.45 var(--sans);min-width:0;
}
.cwx-su-op:hover{border-color:var(--line-strong)}
.cwx-su-op.is-on{border-color:#c6ff29;background:rgba(198,255,41,.10)}
.cwx-su[data-theme="paper"] .cwx-su-op.is-on{border-color:#14171a;background:rgba(198,255,41,.36)}
.cwx-su-op-top{display:flex;align-items:center;justify-content:space-between;gap:6px}
.cwx-su-op-tag{font:700 12px/1.2 var(--mono);color:var(--ink-3)}
.cwx-su-op.is-on .cwx-su-op-tag{color:var(--ok)}
.cwx-su-op-mode{font:700 12px/1 var(--sans);color:var(--cyan);white-space:nowrap}
.cwx-su-op-t{font:700 13px/1.35 var(--sans);color:var(--ink);word-break:break-word}
.cwx-su-op-s{font:400 12px/1.35 var(--sans);color:var(--ink-3);word-break:break-word}

/* 第 5 页：大头像竖卡在场角色（信息放在下一行，绝不截断） */
.cwx-su-npcs{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(136px,100%),1fr));gap:10px;margin-top:10px;min-width:0;max-width:100%}
.cwx-su-npc{
  appearance:none;text-align:center;cursor:pointer;padding:10px 8px;
  border:1px solid var(--line);background:var(--bg-3);color:var(--ink);
  display:flex;flex-direction:column;align-items:center;gap:8px;min-width:0;max-width:100%;overflow:hidden;
}
.cwx-su-npc:hover{border-color:var(--line-strong)}
.cwx-su-npc.is-on{border-color:#c6ff29;background:rgba(198,255,41,.10)}
.cwx-su[data-theme="paper"] .cwx-su-npc.is-on{border-color:#14171a;background:rgba(198,255,41,.35)}
.cwx-su-npc-ava{
  width:84px;height:84px;flex:0 0 84px;position:relative;overflow:hidden;
  border:1px solid var(--line-strong);background:#070a0d;
  display:flex;align-items:center;justify-content:center;
}
.cwx-su-npc-ava img{width:100%;height:100%;object-fit:cover;display:block;position:relative;z-index:2}
.cwx-su-npc-ava .cwx-su-ava-ph{
  font:700 32px/1 var(--sans);color:#eef1ef;position:absolute;inset:0;
  display:flex;align-items:center;justify-content:center;z-index:1;
}
.cwx-su-npc-ava::after{
  content:"";position:absolute;right:0;top:0;width:10px;height:10px;
  background:var(--fac-col,var(--cyan));z-index:3;
}
.cwx-su-npc-info{width:100%;min-width:0}
.cwx-su-npc-name{font:700 13px/1.35 var(--sans);color:var(--ink);word-break:break-word}
.cwx-su-npc-sub{font:400 12px/1.4 var(--sans);color:var(--ink-3);white-space:normal;word-break:break-word;margin-top:2px}

/* 底栏 */
.cwx-su-ft{
  display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;
  padding:10px 14px;background:var(--top);color:#eef1ef;border-top:1px solid rgba(238,241,239,.14);
}
.cwx-su-status{font:400 12px/1.45 var(--sans);color:#c2cdd2;flex:1 1 200px;min-width:0}
.cwx-su-status.is-err{color:#ff6b6b}
.cwx-su-status.is-ok{color:#c6ff29}
.cwx-su-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.cwx-su-btn{
  appearance:none;cursor:pointer;min-height:36px;padding:6px 14px;
  border:1px solid rgba(238,241,239,.32);background:#151f27;color:#eef1ef;
  font:700 13px/1.2 var(--sans);border-radius:0;white-space:nowrap;
}
.cwx-su-btn:hover{border-color:#eef1ef}
.cwx-su-btn.is-main{background:#c6ff29;border-color:#c6ff29;color:#0b1014}
.cwx-su-btn.is-main:hover{background:#d4ff5a}
.cwx-su-btn:disabled{opacity:.48;cursor:not-allowed}
.cwx-su-check{display:inline-flex;align-items:center;gap:6px;font:400 12px/1.3 var(--sans);color:var(--ink-2);cursor:pointer}
.cwx-su-check input{accent-color:var(--cyan);width:14px;height:14px}

/* 移动端窄屏响应式 */
@media (max-width:780px){
  .cwx-su-profile-wrap{grid-template-columns:1fr}
  .cwx-su-sil-card{min-height:280px}
  .cwx-su-intro-list,.cwx-su-styles,.cwx-su-grid-3{grid-template-columns:1fr}
  .cwx-su-openings{grid-template-columns:repeat(2,minmax(0,1fr))}
  .cwx-su-tiers{grid-template-columns:repeat(3,minmax(0,1fr))}
  .cwx-su-grid-4{grid-template-columns:repeat(2,minmax(0,1fr))}
  .cwx-su-grid-5{grid-template-columns:repeat(3,minmax(0,1fr))}
}
@media (max-width:520px){
  .cwx-su-steps{grid-template-columns:repeat(5,minmax(0,1fr))}
  .cwx-su-step{font-size:12px;padding:8px 2px}
  .cwx-su-env-grid,.cwx-su-grid-2,.cwx-su-grid-4,.cwx-su-openings,.cwx-su-items{grid-template-columns:minmax(0,1fr)}
  .cwx-su-npcs{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media (max-width:420px){
  .cwx-su-item{flex-direction:column;align-items:stretch}
  .cwx-su-qty{align-self:flex-start}
}
@media (max-width:300px){
  .cwx-su-npcs{grid-template-columns:minmax(0,1fr)}
}
`;

function injectStyle(doc) {
  if (!doc || !doc.head) return;
  if (doc.getElementById && doc.getElementById(STYLE_ID)) return;
  const st = doc.createElement('style');
  st.id = STYLE_ID;
  st.textContent = CSS;
  doc.head.appendChild(st);
}

function el(doc, tag, cls, text) {
  const n = doc.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined && text !== null) n.textContent = String(text);
  return n;
}

function cloneObj(o) {
  return JSON.parse(JSON.stringify(o));
}

function 是女性(gender) {
  const g = String(gender || '').trim().toLowerCase();
  return g === '女' || g.includes('女') || g === 'female' || g === 'f';
}

function calcCyberLoad(cyber) {
  let sum = 0;
  for (const slot of ['神经', '躯干', '四肢', '感官']) {
    const val = String(cyber?.[slot] || '').trim();
    if (!val) continue;
    const hit = (义体池[slot] || []).find((x) => x.name === val);
    sum += hit ? hit.load : 10;
  }
  return Math.min(100, sum);
}

function 查势力简介(name) {
  const hit = 势力列表.find((f) => f.name === name);
  return hit ? hit.desc : '自定义势力或独立组织，可在开局情境中补充渊源。';
}

function 查城市(name) {
  return 城市列表.find((c) => c.name === name) || 城市列表[0];
}

function 查区域简介(cityObj, areaName) {
  if (!cityObj || !Array.isArray(cityObj.areas)) return '';
  const hit = cityObj.areas.find((a) => a.name === areaName);
  return hit ? hit.desc : '自定义街区或地点，将在第一幕自然展开环境描写。';
}

function 检测运行环境(预览) {
  const w = typeof window !== 'undefined' ? window : globalThis;
  const hasTH = typeof w.getVariables === 'function' && typeof w.insertOrAssignVariables === 'function';
  const hasWB = typeof w.getCharLorebooks === 'function' && typeof w.getWorldbook === 'function';
  const hasTpl = typeof w.EjsTemplate !== 'undefined' || typeof w.STPromptTemplate !== 'undefined' || !!(w.parent && w.parent !== w && (w.parent.EjsTemplate || w.parent.STPromptTemplate));
  return [
    { name: '酒馆助手（JS-Slash-Runner）', desc: '负责读写对话变量与建档写入', ok: hasTH, badge: hasTH ? '已就绪' : (预览 ? '预览态' : '未检测到') },
    { name: '提示词模板（ST-Prompt-Template）', desc: '负责按当前状态动态筛选世界书条目', ok: hasTpl, badge: hasTpl ? '已就绪' : (预览 ? '预览态' : '请确认开启') },
    { name: '角色世界书', desc: '确认本卡已绑定世界书，以保存初始设定与主角档案', ok: hasWB, badge: hasWB ? '已就绪' : (预览 ? '预览态' : '未检测到') },
    { name: 'API 配置提醒', desc: '变量解析支持主模型直接输出，或在 MVU 设置指定额外辅助模型解析（更省主模型上下文、更稳）；后续若启用社交终端，同样可选主模型或副模型。', ok: true, badge: '建议核对' },
  ];
}

function createInitialState(originId = 'custom') {
  const tpl = cloneObj(模板[originId] || 模板.custom);
  const items = {};
  for (const [k, v] of Object.entries(tpl.玩家.背包 || {})) {
    items[k] = v.数量 || 1;
  }
  const skills = Object.values(tpl.玩家.功法 || {}).map((s) => s.名称);
  return {
    originId,
    name: '',
    gender: '男',
    title: '',
    origin: tpl.玩家.档案.出身 || '江湖散人',
    faction: tpl.玩家.档案.所属势力 || '散人',
    city: tpl.世界.所在城市 || '铁锋城',
    area: tpl.世界.当前区域 || '',
    weather: tpl.世界.天气 || '晴',
    period: tpl.世界.时段 || '上午',
    time: tpl.世界.时间 || '09:00',
    security: tpl.世界.治安态 || '常规',
    buildStyle: '',
    stats: cloneObj(tpl.玩家.属性),
    credits: tpl.玩家.信用点 ?? 800,
    renown: tpl.玩家.江湖声望 ?? 0,
    equip: cloneObj(tpl.玩家.装备),
    cyber: cloneObj(tpl.玩家.义体),
    autoCyberBonus: false,
    load: tpl.玩家.状态.义体负荷 ?? 0,
    skills,
    skillFilter: '全部',
    customSkill: '',
    items,
    npcs: [],
    npcFilter: '本城',
    bio: '',
    note: '',
  };
}

function 候选资源表(rel, 资产基址) {
  const list = [];
  if (资产基址) list.push(String(资产基址).replace(/\/?$/, '/') + rel);
  for (const p of 资产多源前缀) list.push(p + rel);
  return list;
}

function 加载图片多源(img, rel, 资产基址, onFail) {
  const list = 候选资源表(rel, 资产基址);
  let i = 0;
  const next = () => {
    if (i >= list.length) {
      if (typeof onFail === 'function') onFail();
      return;
    }
    img.src = list[i++];
  };
  img.addEventListener('error', next);
  next();
}

export function 挂载赛博武侠界面(container, { 写入, 文档, 预览 = false, 资产基址 = '' } = {}) {
  const doc = 文档 || container.ownerDocument || document;
  injectStyle(doc);

  let theme = 'ink';
  try {
    const saved = (typeof localStorage !== 'undefined' && localStorage.getItem(LS_THEME)) || '';
    if (saved === 'paper' || saved === 'ink') theme = saved;
  } catch (_) {}

  let step = 1;
  let state = createInitialState('custom');
  let appliedBonus = { 力量: 0, 敏捷: 0, 内力: 0, 体质: 0, 精神: 0 };
  let busy = false;
  let statusText = '可随时点击顶部步骤切换，所有配置在最终确认前均不会覆盖存档。';
  let statusKind = '';

  const root = el(doc, 'div', 'cwx-su');
  root.setAttribute('data-theme', theme);
  container.innerHTML = '';
  container.appendChild(root);

  function setStatus(text, kind = '') {
    statusText = text;
    statusKind = kind;
    const stEl = root.querySelector('.cwx-su-status');
    if (stEl) {
      stEl.textContent = text;
      stEl.className = 'cwx-su-status' + (kind === 'err' ? ' is-err' : (kind === 'ok' ? ' is-ok' : ''));
    }
  }

  function applyTheme(nextTheme) {
    theme = nextTheme === 'paper' ? 'paper' : 'ink';
    root.setAttribute('data-theme', theme);
    try { if (typeof localStorage !== 'undefined') localStorage.setItem(LS_THEME, theme); } catch (_) {}
    try {
      const ev = typeof CustomEvent === 'function'
        ? new CustomEvent('cwx-setup-theme', { detail: { theme }, bubbles: true })
        : { type: 'cwx-setup-theme', detail: { theme } };
      container.dispatchEvent(ev);
    } catch (_) {}
    render();
  }

  function syncCyberLoadAndBonus() {
    state.load = calcCyberLoad(state.cyber);
    const nextBonus = { 力量: 0, 敏捷: 0, 内力: 0, 体质: 0, 精神: 0 };
    if (state.autoCyberBonus) {
      for (const slot of ['神经', '躯干', '四肢', '感官']) {
        const val = String(state.cyber?.[slot] || '').trim();
        const hit = (义体池[slot] || []).find((x) => x.name === val);
        if (hit && hit.stat) nextBonus[hit.stat] += hit.bonus;
      }
    }
    for (const k of 属性键) {
      const diff = nextBonus[k] - appliedBonus[k];
      if (diff !== 0) {
        state.stats[k] = Math.min(9999, Math.max(0, Number(state.stats[k] || 0) + diff));
      }
    }
    appliedBonus = nextBonus;
  }

  function applyOriginDefaults(originId) {
    const tpl = cloneObj(模板[originId] || 模板.custom);
    state.stats = cloneObj(tpl.玩家.属性);
    state.equip = cloneObj(tpl.玩家.装备);
    state.cyber = cloneObj(tpl.玩家.义体);
    state.credits = tpl.玩家.信用点 ?? 800;
    state.load = tpl.玩家.状态.义体负荷 ?? 0;
    state.skills = Object.values(tpl.玩家.功法 || {}).map((s) => s.名称);
    const items = {};
    for (const [k, v] of Object.entries(tpl.玩家.背包 || {})) items[k] = v.数量 || 1;
    state.items = items;
    state.origin = tpl.玩家.档案.出身 || state.origin;
    state.faction = tpl.玩家.档案.所属势力 || state.faction;
    appliedBonus = { 力量: 0, 敏捷: 0, 内力: 0, 体质: 0, 精神: 0 };
    setStatus(`已套用「${(开场选项.find((o) => o.id === originId) || {}).title || originId}」的默认数值与配装。`, 'ok');
    render();
  }

  function selectOrigin(originId) {
    state.originId = originId;
    const tpl = 模板[originId] || 模板.custom;
    state.city = tpl.世界.所在城市 || state.city;
    state.area = tpl.世界.当前区域 || state.area;
    state.weather = tpl.世界.天气 || state.weather;
    state.period = tpl.世界.时段 || state.period;
    state.time = tpl.世界.时间 || state.time;
    state.security = tpl.世界.治安态 || state.security;
    const op = 开场选项.find((o) => o.id === originId);
    setStatus(`已选择「${op ? op.title : originId}」；你在前面配置的五维/配装/功法已保留。`);
    render();
  }

  function updateDerivedBar(target) {
    const nums = 属性键.map((k) => Math.min(9999, Math.max(0, Math.round(Number(state.stats[k] || 0)))));
    const power = Math.round(nums.reduce((a, b) => a + b, 0) / 5);
    const realm = 计算境界(power);
    const hp = 计算上限(state.stats.体质);
    const mp = 计算上限(state.stats.内力);
    const sp = 计算上限(state.stats.精神);
    const stm = 计算上限(state.stats.力量);
    target.innerHTML = '';
    const add = (label, val, warn = false) => {
      const span = el(doc, 'span');
      span.appendChild(doc.createTextNode(label + ' '));
      span.appendChild(el(doc, 'b', warn ? 'is-warn' : '', String(val)));
      target.appendChild(span);
    };
    add('战力', power);
    add('境界', realm);
    add('生命', hp);
    add('内力', mp);
    add('精神', sp);
    add('体力', stm);
    add('义体负荷', state.load + '/100', state.load >= 50);
  }

  async function submit() {
    if (busy) return;
    const op = 开场选项.find((o) => o.id === state.originId) || 开场选项[0];
    const finalName = String(state.name || '').trim() || '无名行客';
    const 玩家段 = 组装玩家载荷({ ...state, name: finalName });
    const payload = {
      名字: finalName,
      玩家段,
      起点: op.id,
      模式: op.mode === 'preset' ? 'preset' : 'free',
      swipeId: op.mode === 'preset' ? op.swipeId : undefined,
    };

    if (预览 || typeof 写入 !== 'function') {
      setStatus(`预览模式已生成「${finalName}」建档载荷（${op.mode === 'preset' ? '预制开场 ' + op.swipeId : '自定义开场'}，在场 ${state.npcs.length} 人）。`, 'ok');
      container.dispatchEvent(new CustomEvent('setup:preview', { detail: payload, bubbles: true }));
      return;
    }

    busy = true;
    root.querySelectorAll('.cwx-su-btn').forEach((b) => { b.disabled = true; });
    setStatus('正在写入 [initvar] 与 [主角档案]…');
    try {
      const res = await 写入(payload);
      setStatus(`建档完成：${finalName} 已落盘${res?.模式 === 'preset' ? '，已切至预制开场 ' + res.swipeId : '，已发送开局指令'}。`, 'ok');
    } catch (e) {
      setStatus('建档失败：' + (e && e.message ? e.message : String(e)), 'err');
    } finally {
      busy = false;
      root.querySelectorAll('.cwx-su-btn').forEach((b) => { b.disabled = false; });
    }
  }

  /* ---- 5 页渲染函数 ---- */
  function renderStep1(body) {
    const intro = el(doc, 'div', 'cwx-su-sec');
    const ih = el(doc, 'div', 'cwx-su-sec-h');
    ih.appendChild(el(doc, 'span', 'cwx-su-sec-t', '欢迎来到《赛博武侠》'));
    ih.appendChild(el(doc, 'span', 'cwx-su-hint', '共 5 步，约 1 分钟完成建档'));
    intro.appendChild(ih);
    const list = el(doc, 'div', 'cwx-su-intro-list');
    [
      ['霓虹与刀光并存的十城江湖', '公元 2187 年，古武宗门与义体巨企共分十座风格迥异的城邦。你可以拜入名门修习剑气丹火，也能游走下城改装义体、接单行镖，走出自己的江湖路。'],
      ['五步建档 · 随时查阅卷宗', '接下来按步骤定好主角档案、流派数值、随身装备功法与开场地点；进入对话后，点屏幕旁的悬浮徽章即可随时查看属性、十城舆图、据点与人物档案。'],
      ['纯武或义体 · 成长路线自由', '既可以专修传统内功兵刃，也能植入机械义体换取爆发战力，或两者兼修；开局后依然能在江湖中拜师学艺、更换装备或购置据点。'],
    ].forEach(([h, p]) => {
      const c = el(doc, 'div', 'cwx-su-intro-card');
      c.appendChild(el(doc, 'b', '', h));
      c.appendChild(el(doc, 'span', '', p));
      list.appendChild(c);
    });
    intro.appendChild(list);
    body.appendChild(intro);

    const env = el(doc, 'div', 'cwx-su-sec');
    const eh = el(doc, 'div', 'cwx-su-sec-h');
    eh.appendChild(el(doc, 'span', 'cwx-su-sec-t', '运行环境检测'));
    eh.appendChild(el(doc, 'span', 'cwx-su-hint', 预览 ? '当前处于本地预览模式，可正常体验全部 5 步流程' : '正式建档需启用酒馆助手与 MVU'));
    env.appendChild(eh);
    const grid = el(doc, 'div', 'cwx-su-env-grid');
    检测运行环境(预览).forEach((item) => {
      const row = el(doc, 'div', 'cwx-su-env-item');
      const left = el(doc, 'div');
      left.appendChild(el(doc, 'b', '', item.name));
      left.appendChild(el(doc, 'small', '', item.desc));
      row.appendChild(left);
      row.appendChild(el(doc, 'span', 'cwx-su-tag' + (item.ok ? '' : ' is-warn'), item.badge));
      grid.appendChild(row);
    });
    env.appendChild(grid);
    body.appendChild(env);
  }

  function renderStep2(body) {
    const sec = el(doc, 'div', 'cwx-su-sec');
    const sh = el(doc, 'div', 'cwx-su-sec-h');
    sh.appendChild(el(doc, 'span', 'cwx-su-sec-t', '主角档案'));
    sh.appendChild(el(doc, 'span', 'cwx-su-hint', '切换男 / 女可实时预览右侧海报剪影'));
    sec.appendChild(sh);

    const wrap = el(doc, 'div', 'cwx-su-profile-wrap');
    const left = el(doc, 'div', 'cwx-su-profile-left');

    const g1 = el(doc, 'div', 'cwx-su-grid-2');
    const mkInp = (label, val, ph, onV, type = 'text') => {
      const f = el(doc, 'div', 'cwx-su-field');
      f.appendChild(el(doc, 'label', '', label));
      const inp = el(doc, 'input');
      inp.type = type;
      inp.value = val == null ? '' : String(val);
      if (ph) inp.placeholder = ph;
      inp.addEventListener('input', () => onV(inp.value));
      f.appendChild(inp);
      return f;
    };

    g1.appendChild(mkInp('姓名', state.name, '请输入主角姓名', (v) => {
      state.name = v;
      const nm = root.querySelector('.cwx-su-sil-name');
      if (nm) nm.textContent = v.trim() || '无名行客';
    }));

    const gField = el(doc, 'div', 'cwx-su-field');
    gField.appendChild(el(doc, 'label', '', '性别（实时联动剪影）'));
    const gRow = el(doc, 'div', 'cwx-su-row');
    ['男', '女'].forEach((sx) => {
      const c = el(doc, 'button', 'cwx-su-chip' + (state.gender === sx ? ' is-on' : ''), sx);
      c.type = 'button';
      c.addEventListener('click', () => { state.gender = sx; render(); });
      gRow.appendChild(c);
    });
    const gCustom = el(doc, 'input');
    gCustom.type = 'text';
    gCustom.placeholder = '自填';
    gCustom.style.maxWidth = '84px';
    gCustom.value = (state.gender !== '男' && state.gender !== '女') ? state.gender : '';
    gCustom.addEventListener('input', () => {
      if (gCustom.value.trim()) state.gender = gCustom.value.trim();
    });
    gRow.appendChild(gCustom);
    gField.appendChild(gRow);
    g1.appendChild(gField);
    left.appendChild(g1);

    const g2 = el(doc, 'div', 'cwx-su-grid-3');
    g2.appendChild(mkInp('出身', state.origin, '江湖散人 / 街头义体客', (v) => { state.origin = v; }));
    g2.appendChild(mkInp('称号（选填）', state.title, '例：夜雨孤刃', (v) => { state.title = v; }));
    g2.appendChild(mkInp('初始信用点', state.credits, '800', (v) => { state.credits = Math.max(0, Math.round(Number(v) || 0)); }, 'number'));
    left.appendChild(g2);

    // 所属势力 + 一句话简介
    const facField = el(doc, 'div', 'cwx-su-field');
    facField.appendChild(el(doc, 'label', '', '所属势力'));
    const facRow = el(doc, 'div', 'cwx-su-grid-2');
    const facSel = el(doc, 'select');
    const inList = 势力列表.some((x) => x.name === state.faction);
    势力列表.forEach((f) => {
      const o = el(doc, 'option', '', f.name);
      o.value = f.name;
      if (state.faction === f.name) o.selected = true;
      facSel.appendChild(o);
    });
    const customOpt = el(doc, 'option', '', '（自定义势力）');
    customOpt.value = '__custom__';
    if (!inList) customOpt.selected = true;
    facSel.appendChild(customOpt);
    const facInp = el(doc, 'input');
    facInp.type = 'text';
    facInp.placeholder = '自定义势力名（选择左侧自定义时填）';
    facInp.value = inList ? '' : state.faction;
    const facBrief = el(doc, 'div', 'cwx-su-brief', 查势力简介(state.faction));
    facSel.addEventListener('change', () => {
      if (facSel.value === '__custom__') {
        state.faction = facInp.value.trim() || '散人';
      } else {
        state.faction = facSel.value;
        facInp.value = '';
      }
      facBrief.textContent = 查势力简介(state.faction);
      const meta = root.querySelector('.cwx-su-sil-meta');
      if (meta) meta.textContent = `${state.gender || '男'} · ${state.faction || '散人'}`;
    });
    facInp.addEventListener('input', () => {
      if (facInp.value.trim()) {
        state.faction = facInp.value.trim();
        facSel.value = '__custom__';
        facBrief.textContent = 查势力简介(state.faction);
      }
    });
    facRow.appendChild(facSel);
    facRow.appendChild(facInp);
    facField.appendChild(facRow);
    facField.appendChild(facBrief);
    left.appendChild(facField);

    // 外貌 / 性格与背景补充（拉伸填充左列高度，消除拉宽后大片留白）
    const bioField = el(doc, 'div', 'cwx-su-bio-field');
    const bioLabel = el(doc, 'label', '', '外貌 / 性格与背景补充（选填）');
    bioLabel.style.font = '700 12px/1.25 var(--sans)';
    bioLabel.style.color = 'var(--ink-2)';
    const bioTa = el(doc, 'textarea');
    bioTa.placeholder = '可简述外貌特征、行事风格或过往经历，建档后写入 [主角档案] 供剧情参考。';
    bioTa.value = state.bio || '';
    bioTa.addEventListener('input', () => { state.bio = bioTa.value; });
    bioField.appendChild(bioLabel);
    bioField.appendChild(bioTa);
    left.appendChild(bioField);

    wrap.appendChild(left);

    // 右侧实时剪影海报
    const female = 是女性(state.gender);
    const silCard = el(doc, 'div', 'cwx-su-sil-card');
    const silImg = el(doc, 'img', 'cwx-su-sil-img' + (female ? ' is-female' : ''));
    silImg.alt = female ? '女侠客剪影' : '男侠客剪影';
    silImg.setAttribute('data-silhouette', female ? 剪影文件.female : 剪影文件.male);
    const silPh = el(doc, 'div', 'cwx-su-sil-ph', '未检测到剪影文件，请确认 st-assets 资源可访问。');
    加载图片多源(silImg, female ? 剪影文件.female : 剪影文件.male, 资产基址, () => {
      if (silImg.parentNode) silImg.parentNode.removeChild(silImg);
      silPh.style.display = 'block';
    });
    silCard.appendChild(silImg);
    silCard.appendChild(el(doc, 'div', 'cwx-su-sil-vig'));
    silCard.appendChild(el(doc, 'div', 'cwx-su-sil-slash'));

    const sTop = el(doc, 'div', 'cwx-su-sil-top');
    sTop.appendChild(el(doc, 'div', 'cwx-su-sil-kicker', 'CYBER·WUXIA // SILHOUETTE'));
    sTop.appendChild(el(doc, 'div', 'cwx-su-sil-name', state.name.trim() || '无名行客'));
    sTop.appendChild(el(doc, 'div', 'cwx-su-sil-meta', `${state.gender || '男'} · ${state.faction || '散人'}`));
    silCard.appendChild(sTop);
    silCard.appendChild(silPh);

    const sBot = el(doc, 'div', 'cwx-su-sil-bot');
    sBot.appendChild(el(doc, 'div', 'cwx-su-sil-meta', female ? '女侠客水墨剪影预览' : '男侠客水墨剪影预览'));
    silCard.appendChild(sBot);

    wrap.appendChild(silCard);
    sec.appendChild(wrap);
    body.appendChild(sec);
  }

  function renderStep3(body) {
    const sec = el(doc, 'div', 'cwx-su-sec');
    const sh = el(doc, 'div', 'cwx-su-sec-h');
    sh.appendChild(el(doc, 'span', 'cwx-su-sec-t', '三大修行流派（快捷模板）'));
    sh.appendChild(el(doc, 'span', 'cwx-su-hint', '点选仅填充推荐配置，之后仍可单改任意一项'));
    sec.appendChild(sh);

    const styleCards = el(doc, 'div', 'cwx-su-styles');
    流派模板.forEach((st) => {
      const c = el(doc, 'button', 'cwx-su-style-card' + (state.buildStyle === st.id ? ' is-on' : ''));
      c.type = 'button';
      c.setAttribute('data-style', st.id);
      c.appendChild(el(doc, 'b', '', st.label));
      c.appendChild(el(doc, 'span', '', st.desc));
      c.addEventListener('click', () => {
        state.buildStyle = st.id;
        state.stats = cloneObj(st.stats);
        state.cyber = cloneObj(st.cyber);
        state.equip = cloneObj(st.equip);
        state.skills = st.skills.slice();
        state.items = cloneObj(st.items);
        appliedBonus = { 力量: 0, 敏捷: 0, 内力: 0, 体质: 0, 精神: 0 };
        state.load = calcCyberLoad(state.cyber);
        setStatus(`已套用「${st.label}」模板。`);
        render();
      });
      styleCards.appendChild(c);
    });
    sec.appendChild(styleCards);
    body.appendChild(sec);

    const sec2 = el(doc, 'div', 'cwx-su-sec');
    const s2h = el(doc, 'div', 'cwx-su-sec-h');
    s2h.appendChild(el(doc, 'span', 'cwx-su-sec-t', '五维数值与境界档位'));
    s2h.appendChild(el(doc, 'span', 'cwx-su-hint', '单项取值范围：0 ~ 9999（战力取五维均值）'));
    sec2.appendChild(s2h);

    const tiers = el(doc, 'div', 'cwx-su-tiers');
    境界档位.forEach((tr) => {
      const b = el(doc, 'button', 'cwx-su-chip', `${tr.label} (${tr.power})`);
      b.type = 'button';
      b.setAttribute('data-tier', tr.id);
      b.addEventListener('click', () => {
        state.stats = cloneObj(tr.stats);
        appliedBonus = { 力量: 0, 敏捷: 0, 内力: 0, 体质: 0, 精神: 0 };
        syncCyberLoadAndBonus();
        render();
      });
      tiers.appendChild(b);
    });
    sec2.appendChild(tiers);

    const derivedBar = el(doc, 'div', 'cwx-su-derived');
    const g5 = el(doc, 'div', 'cwx-su-grid-5');
    属性键.forEach((k) => {
      const f = el(doc, 'div', 'cwx-su-field');
      f.appendChild(el(doc, 'label', '', `${k}（0~9999）`));
      const inp = el(doc, 'input');
      inp.type = 'number';
      inp.min = '0';
      inp.max = '9999';
      inp.value = String(state.stats[k] ?? 60);
      inp.addEventListener('input', () => {
        state.stats[k] = Math.min(9999, Math.max(0, Math.round(Number(inp.value) || 0)));
        updateDerivedBar(derivedBar);
      });
      f.appendChild(inp);
      g5.appendChild(f);
    });
    sec2.appendChild(g5);
    updateDerivedBar(derivedBar);
    sec2.appendChild(derivedBar);
    body.appendChild(sec2);
  }

  function renderStep4(body) {
    const sEq = el(doc, 'div', 'cwx-su-sec');
    const seh = el(doc, 'div', 'cwx-su-sec-h');
    seh.appendChild(el(doc, 'span', 'cwx-su-sec-t', '外置装备与四槽植入义体'));
    const ck = el(doc, 'label', 'cwx-su-check');
    const ckBox = el(doc, 'input');
    ckBox.type = 'checkbox';
    ckBox.checked = !!state.autoCyberBonus;
    ckBox.addEventListener('change', () => {
      state.autoCyberBonus = ckBox.checked;
      syncCyberLoadAndBonus();
      render();
    });
    ck.appendChild(ckBox);
    ck.appendChild(doc.createTextNode('自动计入义体基础加成（+60/槽）'));
    seh.appendChild(ck);
    sEq.appendChild(seh);

    const gEq = el(doc, 'div', 'cwx-su-grid-3');
    ['武器', '防具', '饰品'].forEach((slot) => {
      const f = el(doc, 'div', 'cwx-su-field');
      f.appendChild(el(doc, 'label', '', `${slot}（不加负荷）`));
      const sel = el(doc, 'select');
      const empty = el(doc, 'option', '', '（留空）');
      empty.value = '';
      sel.appendChild(empty);
      (装备池[slot] || []).forEach((name) => {
        const o = el(doc, 'option', '', name);
        o.value = name;
        if (state.equip[slot] === name) o.selected = true;
        sel.appendChild(o);
      });
      sel.addEventListener('change', () => { state.equip[slot] = sel.value || null; });
      f.appendChild(sel);
      gEq.appendChild(f);
    });
    sEq.appendChild(gEq);

    const gCy = el(doc, 'div', 'cwx-su-grid-4');
    gCy.style.marginTop = '10px';
    ['神经', '躯干', '四肢', '感官'].forEach((slot) => {
      const f = el(doc, 'div', 'cwx-su-field');
      const pool = 义体池[slot] || [];
      f.appendChild(el(doc, 'label', '', pool[0] ? `${slot}槽（+${pool[0].stat}/负荷+${pool[0].load}）` : `${slot}槽`));
      const sel = el(doc, 'select');
      const empty = el(doc, 'option', '', '（空槽 · 0负荷）');
      empty.value = '';
      sel.appendChild(empty);
      pool.forEach((item) => {
        const o = el(doc, 'option', '', item.name);
        o.value = item.name;
        if (state.cyber[slot] === item.name) o.selected = true;
        sel.appendChild(o);
      });
      sel.addEventListener('change', () => {
        state.cyber[slot] = sel.value || null;
        syncCyberLoadAndBonus();
        render();
      });
      f.appendChild(sel);
      gCy.appendChild(f);
    });
    sEq.appendChild(gCy);
    body.appendChild(sEq);

    const sSk = el(doc, 'div', 'cwx-su-sec');
    const ssh = el(doc, 'div', 'cwx-su-sec-h');
    ssh.appendChild(el(doc, 'span', 'cwx-su-sec-t', `初始功法（${state.skills.length}/3）`));
    const sfRow = el(doc, 'div', 'cwx-su-row');
    ['全部', '武道', '科技', '混合', '无门派'].forEach((flt) => {
      const b = el(doc, 'button', 'cwx-su-chip is-alt' + (state.skillFilter === flt ? ' is-on' : ''), flt);
      b.type = 'button';
      b.setAttribute('data-skill-filter', flt);
      b.addEventListener('click', () => { state.skillFilter = flt; render(); });
      sfRow.appendChild(b);
    });
    ssh.appendChild(sfRow);
    sSk.appendChild(ssh);

    const skRow = el(doc, 'div', 'cwx-su-row');
    功法池.filter((s) => {
      if (state.skillFilter === '全部') return true;
      if (state.skillFilter === '无门派') return !!s.unaffiliated;
      return s.style === state.skillFilter;
    }).forEach((sk) => {
      const on = state.skills.includes(sk.name);
      const b = el(doc, 'button', 'cwx-su-chip' + (on ? ' is-on' : ''), `${sk.name} · ${sk.style}${sk.unaffiliated ? '（通用）' : ''}`);
      b.type = 'button';
      b.title = sk.desc;
      b.addEventListener('click', () => {
        if (on) state.skills = state.skills.filter((x) => x !== sk.name);
        else if (state.skills.length < 3) state.skills.push(sk.name);
        else setStatus('初始功法最多选择 3 门，请先取消一门。', 'err');
        render();
      });
      skRow.appendChild(b);
    });
    sSk.appendChild(skRow);

    const addRow = el(doc, 'div', 'cwx-su-row');
    addRow.style.marginTop = '8px';
    const addInp = el(doc, 'input');
    addInp.type = 'text';
    addInp.placeholder = '手动添加自定义功法名';
    addInp.style.maxWidth = '240px';
    addInp.value = state.customSkill;
    addInp.addEventListener('input', () => { state.customSkill = addInp.value; });
    const addBtn = el(doc, 'button', 'cwx-su-chip', '＋ 加入功法');
    addBtn.type = 'button';
    addBtn.addEventListener('click', () => {
      const nm = state.customSkill.trim();
      if (!nm) return;
      if (state.skills.length >= 3) { setStatus('初始功法最多选择 3 门。', 'err'); return; }
      if (!state.skills.includes(nm)) state.skills.push(nm);
      state.customSkill = '';
      render();
    });
    addRow.appendChild(addInp);
    addRow.appendChild(addBtn);
    sSk.appendChild(addRow);
    body.appendChild(sSk);

    const sIt = el(doc, 'div', 'cwx-su-sec');
    const sih = el(doc, 'div', 'cwx-su-sec-h');
    sih.appendChild(el(doc, 'span', 'cwx-su-sec-t', '初始消耗品与道具'));
    sih.appendChild(el(doc, 'span', 'cwx-su-hint', '窄屏自动换行，完整显示说明'));
    sIt.appendChild(sih);
    const itemsGrid = el(doc, 'div', 'cwx-su-items');
    道具池.forEach((it) => {
      const qty = Math.max(0, Number(state.items[it.name] || 0));
      const box = el(doc, 'div', 'cwx-su-item');
      const meta = el(doc, 'div', 'cwx-su-item-meta');
      meta.appendChild(el(doc, 'b', '', `${it.name} · ${it.type}`));
      meta.appendChild(el(doc, 'small', '', it.desc));
      const ctrl = el(doc, 'div', 'cwx-su-qty');
      const minus = el(doc, 'button', '', '−');
      minus.type = 'button';
      minus.addEventListener('click', () => { state.items[it.name] = Math.max(0, qty - 1); render(); });
      const val = el(doc, 'span', '', String(qty));
      const plus = el(doc, 'button', '', '+');
      plus.type = 'button';
      plus.addEventListener('click', () => { state.items[it.name] = Math.min(20, qty + 1); render(); });
      ctrl.appendChild(minus);
      ctrl.appendChild(val);
      ctrl.appendChild(plus);
      box.appendChild(meta);
      box.appendChild(ctrl);
      itemsGrid.appendChild(box);
    });
    sIt.appendChild(itemsGrid);
    body.appendChild(sIt);
  }

  function renderStep5(body) {
    const op = 开场选项.find((o) => o.id === state.originId) || 开场选项[0];
    const cityObj = 查城市(state.city);

    const sOp = el(doc, 'div', 'cwx-su-sec');
    const soh = el(doc, 'div', 'cwx-su-sec-h');
    soh.appendChild(el(doc, 'span', 'cwx-su-sec-t', '选择开场与起点'));
    if (op.mode === 'preset') {
      const applyBtn = el(doc, 'button', 'cwx-su-chip', '套用该开场默认数值与配装');
      applyBtn.type = 'button';
      applyBtn.addEventListener('click', () => applyOriginDefaults(op.id));
      soh.appendChild(applyBtn);
    } else {
      soh.appendChild(el(doc, 'span', 'cwx-su-hint', '切换开场会保留你前面已配好的数值与装备'));
    }
    sOp.appendChild(soh);

    const ops = el(doc, 'div', 'cwx-su-openings');
    开场选项.forEach((item) => {
      const btn = el(doc, 'button', 'cwx-su-op' + (state.originId === item.id ? ' is-on' : ''));
      btn.type = 'button';
      btn.setAttribute('data-origin', item.id);
      const top = el(doc, 'div', 'cwx-su-op-top');
      top.appendChild(el(doc, 'span', 'cwx-su-op-tag', item.tag));
      top.appendChild(el(doc, 'span', 'cwx-su-op-mode', item.mode === 'free' ? '自由生成' : '预制开场'));
      btn.appendChild(top);
      btn.appendChild(el(doc, 'div', 'cwx-su-op-t', item.title));
      btn.appendChild(el(doc, 'div', 'cwx-su-op-s', item.sub));
      btn.addEventListener('click', () => selectOrigin(item.id));
      ops.appendChild(btn);
    });
    sOp.appendChild(ops);

    // 起始城市与区域（含一句话简介）
    const locGrid = el(doc, 'div', 'cwx-su-grid-2');
    locGrid.style.marginTop = '12px';

    const cField = el(doc, 'div', 'cwx-su-field');
    cField.appendChild(el(doc, 'label', '', '起始城市'));
    const cSel = el(doc, 'select');
    城市列表.forEach((c) => {
      const o = el(doc, 'option', '', c.name);
      o.value = c.name;
      if (state.city === c.name) o.selected = true;
      cSel.appendChild(o);
    });
    cSel.addEventListener('change', () => {
      const c = 查城市(cSel.value);
      state.city = c.name;
      state.area = (c.areas && c.areas[0] ? c.areas[0].name : '');
      state.weather = c.weather;
      state.period = c.period;
      state.time = c.time;
      state.security = c.security;
      render();
    });
    cField.appendChild(cSel);
    cField.appendChild(el(doc, 'div', 'cwx-su-brief', cityObj.desc));
    locGrid.appendChild(cField);

    const aField = el(doc, 'div', 'cwx-su-field');
    aField.appendChild(el(doc, 'label', '', '当前区域'));
    const aSel = el(doc, 'select');
    const areas = cityObj.areas || [];
    const areaInList = areas.some((a) => a.name === state.area);
    areas.forEach((a) => {
      const o = el(doc, 'option', '', a.name);
      o.value = a.name;
      if (state.area === a.name) o.selected = true;
      aSel.appendChild(o);
    });
    const aCustomOpt = el(doc, 'option', '', '（自定义区域）');
    aCustomOpt.value = '__custom__';
    if (!areaInList) aCustomOpt.selected = true;
    aSel.appendChild(aCustomOpt);
    const aBrief = el(doc, 'div', 'cwx-su-brief', 查区域简介(cityObj, state.area));
    aSel.addEventListener('change', () => {
      if (aSel.value !== '__custom__') {
        state.area = aSel.value;
        aBrief.textContent = 查区域简介(cityObj, state.area);
        render();
      } else {
        state.area = '';
        render();
      }
    });
    aField.appendChild(aSel);
    if (!areaInList) {
      const aInp = el(doc, 'input');
      aInp.type = 'text';
      aInp.placeholder = '输入自定义区域名';
      aInp.value = state.area;
      aInp.addEventListener('input', () => { state.area = aInp.value; });
      aField.appendChild(aInp);
    }
    aField.appendChild(aBrief);
    locGrid.appendChild(aField);
    sOp.appendChild(locGrid);

    if (op.mode === 'free') {
      const nf = el(doc, 'div', 'cwx-su-field');
      nf.style.marginTop = '10px';
      nf.appendChild(el(doc, 'label', '', '自定义开场情境（选填）'));
      const ta = el(doc, 'textarea');
      ta.placeholder = '例：酸雨刚停，我在茶寮里拆开一封无名委托信……';
      ta.value = state.note;
      ta.addEventListener('input', () => { state.note = ta.value; });
      nf.appendChild(ta);
      sOp.appendChild(nf);
    }
    body.appendChild(sOp);

    // 开局在场角色（大头像 84x84 + 下方文字信息不截断）
    const sNpc = el(doc, 'div', 'cwx-su-sec');
    const snh = el(doc, 'div', 'cwx-su-sec-h');
    snh.appendChild(el(doc, 'span', 'cwx-su-sec-t', `开局在场角色（${state.npcs.length}/2，默认独行）`));
    const nfRow = el(doc, 'div', 'cwx-su-row');
    ['本城', '跨城', '全部'].forEach((flt) => {
      const b = el(doc, 'button', 'cwx-su-chip is-alt' + (state.npcFilter === flt ? ' is-on' : ''), flt);
      b.type = 'button';
      b.addEventListener('click', () => { state.npcFilter = flt; render(); });
      nfRow.appendChild(b);
    });
    const clearNpc = el(doc, 'button', 'cwx-su-chip', '清空（独行）');
    clearNpc.type = 'button';
    clearNpc.addEventListener('click', () => { state.npcs = []; render(); });
    nfRow.appendChild(clearNpc);
    snh.appendChild(nfRow);
    sNpc.appendChild(snh);

    const npcList = 在场角色池.slice().sort((a, b) => {
      const ra = a.city === state.city ? 0 : (a.city === '跨城' ? 1 : 2);
      const rb = b.city === state.city ? 0 : (b.city === '跨城' ? 1 : 2);
      return ra - rb;
    }).filter((n) => {
      if (state.npcFilter === '本城') return n.city === state.city;
      if (state.npcFilter === '跨城') return n.city === '跨城';
      return true;
    });

    const npcsGrid = el(doc, 'div', 'cwx-su-npcs');
    npcList.forEach((npc) => {
      const on = state.npcs.includes(npc.name);
      const card = el(doc, 'button', 'cwx-su-npc' + (on ? ' is-on' : ''));
      card.type = 'button';
      card.setAttribute('data-npc', npc.name);
      const ava = el(doc, 'div', 'cwx-su-npc-ava');
      ava.setAttribute('data-avatar-slot', npc.slug);
      if (ava.style && typeof ava.style.setProperty === 'function') {
        ava.style.setProperty('--fac-col', 势力色表[npc.faction] || '#00b7b7');
      }
      ava.appendChild(el(doc, 'span', 'cwx-su-ava-ph', npc.name.slice(0, 1)));
      const img = el(doc, 'img');
      img.alt = npc.name;
      img.loading = 'lazy';
      ava.appendChild(img);
      加载图片多源(img, `portraits/${npc.slug}.webp`, 资产基址, () => {
        if (img.parentNode) img.parentNode.removeChild(img);
      });
      const info = el(doc, 'div', 'cwx-su-npc-info');
      info.appendChild(el(doc, 'div', 'cwx-su-npc-name', `${npc.name} · ${npc.gender}`));
      info.appendChild(el(doc, 'div', 'cwx-su-npc-sub', `${npc.faction} · ${npc.role}`));
      info.appendChild(el(doc, 'div', 'cwx-su-npc-sub', npc.city));
      card.appendChild(ava);
      card.appendChild(info);
      card.addEventListener('click', () => {
        if (on) state.npcs = state.npcs.filter((x) => x !== npc.name);
        else if (state.npcs.length < 2) state.npcs.push(npc.name);
        else setStatus('开局在场角色最多选择 2 人，请先取消一人。', 'err');
        render();
      });
      npcsGrid.appendChild(card);
    });
    sNpc.appendChild(npcsGrid);
    body.appendChild(sNpc);
  }

  function render() {
    root.innerHTML = '';
    root.setAttribute('data-theme', theme);
    const op = 开场选项.find((o) => o.id === state.originId) || 开场选项[0];

    // 顶栏
    const hd = el(doc, 'div', 'cwx-su-hd');
    const brand = el(doc, 'div', 'cwx-su-brand');
    brand.appendChild(el(doc, 'span', 'cwx-su-badge', 'CWX'));
    brand.appendChild(el(doc, 'span', 'cwx-su-title', '赛博武侠 · 开局建档'));
    hd.appendChild(brand);

    const hr = el(doc, 'div', 'cwx-su-hd-right');
    hr.appendChild(el(doc, 'span', 'cwx-su-step-txt', `第 ${step} / 5 步`));
    const tBtn = el(doc, 'button', 'cwx-su-theme', theme === 'ink' ? '素纸日间' : '暗墨夜间');
    tBtn.type = 'button';
    tBtn.setAttribute('data-action', 'theme');
    tBtn.addEventListener('click', () => applyTheme(theme === 'ink' ? 'paper' : 'ink'));
    hr.appendChild(tBtn);
    hd.appendChild(hr);
    root.appendChild(hd);

    // 5 步导航条
    const stepsBar = el(doc, 'div', 'cwx-su-steps');
    stepsBar.setAttribute('role', 'tablist');
    步骤表.forEach((s) => {
      const b = el(doc, 'button', 'cwx-su-step' + (step === s.idx ? ' is-on' : (s.idx < step ? ' is-done' : '')), s.label);
      b.type = 'button';
      b.setAttribute('data-step', String(s.idx));
      b.setAttribute('aria-selected', String(step === s.idx));
      b.addEventListener('click', () => { step = s.idx; render(); });
      stepsBar.appendChild(b);
    });
    root.appendChild(stepsBar);

    const body = el(doc, 'div', 'cwx-su-body');
    if (step === 1) renderStep1(body);
    else if (step === 2) renderStep2(body);
    else if (step === 3) renderStep3(body);
    else if (step === 4) renderStep4(body);
    else renderStep5(body);
    root.appendChild(body);

    // 底栏（翻页 + 唯一明确主按钮）
    const ft = el(doc, 'div', 'cwx-su-ft');
    ft.appendChild(el(doc, 'div', 'cwx-su-status' + (statusKind === 'err' ? ' is-err' : (statusKind === 'ok' ? ' is-ok' : '')), statusText));
    const acts = el(doc, 'div', 'cwx-su-actions');
    if (step > 1) {
      const prevBtn = el(doc, 'button', 'cwx-su-btn', '上一步');
      prevBtn.type = 'button';
      prevBtn.setAttribute('data-action', 'prev');
      prevBtn.addEventListener('click', () => { step -= 1; render(); });
      acts.appendChild(prevBtn);
    }
    if (step < 5) {
      const nextBtn = el(doc, 'button', 'cwx-su-btn is-main', '下一步');
      nextBtn.type = 'button';
      nextBtn.setAttribute('data-action', 'next');
      nextBtn.addEventListener('click', () => { step += 1; render(); });
      acts.appendChild(nextBtn);
    } else {
      const submitBtn = el(
        doc,
        'button',
        'cwx-su-btn is-main',
        op.mode === 'free' ? '完成建档 · 生成自定义首幕' : '完成建档 · 进入所选预制开场',
      );
      submitBtn.type = 'button';
      submitBtn.setAttribute('data-action', 'submit');
      submitBtn.addEventListener('click', submit);
      acts.appendChild(submitBtn);
    }
    ft.appendChild(acts);
    root.appendChild(ft);
  }

  render();
  return {
    获取状态: () => cloneObj(state),
    获取当前步: () => step,
    切步: (n) => { if (n >= 1 && n <= 5) { step = n; render(); } },
    设主题: applyTheme,
    获取载荷: () => 组装玩家载荷({ ...state, name: String(state.name || '').trim() || '无名行客' }),
    刷新: render,
    销毁: () => { container.innerHTML = ''; },
  };
}
