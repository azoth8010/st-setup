// 用迷宫饭真实配置挂载一次，确认没有写死的本卡数据残留
import { JSDOM } from 'jsdom';
import { 挂载 } from '../src/wizard.js';
import { 配置 } from '../cards/manfan/config.js';

const dom = new JSDOM('<!doctype html><body><div id="slot"></div></body>', { pretendToBeVisual: true });
globalThis.window = dom.window; globalThis.document = dom.window.document;
globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window);
globalThis.CustomEvent = dom.window.CustomEvent;
globalThis.requestAnimationFrame = (fn) => setTimeout(fn, 0);

const 容器 = document.getElementById('slot');
let 收到 = null;
const 句柄 = 挂载(容器, { 配置, 写入: async (p) => { 收到 = p; return { 书: 'W', 条目名: '[initvar]', 字节数: 1, 发送: 'create' }; } });

let 通过 = 0, 失败 = 0;
const 断言 = (c, m) => { c ? (通过++, console.log('  ✓', m)) : (失败++, console.log('  ✗', m)); };
const 取 = (id) => 容器.querySelector('#' + id);
const 点 = (el) => el.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true }));

断言(取('root').querySelector('.hd-title').textContent === '迷宫饭', '标题来自配置');
断言(容器.querySelectorAll('.decl').length === 4, '声明四段来自配置');
const 声明全文 = Array.from(容器.querySelectorAll('.decl')).map((el) => el.textContent).join('\n');
断言(
  声明全文.includes('不含任何原作漫画、动画或官方角色头像与图像') &&
  声明全文.includes('自定义角色头像') &&
  声明全文.includes('不承担任何版权或合规责任'),
  '向导免责声明已同步 SQ-7 自定义角色头像本地合规条款'
);
断言(容器.querySelectorAll('#races .chip').length === 10, '种族 10 个');
断言(容器.querySelectorAll('#jobs .chip').length === 8, '战斗职业 8 个');
断言(容器.querySelectorAll('#lives .chip').length === 8, '生活职业 8 个（含不选）');
断言(容器.querySelectorAll('#opt-box .opt').length === 4, '起点 4 个（β-A / β-B / β-C / β-D，不含已废弃的 α）');
断言(容器.querySelector('[data-opt="1"]').disabled === false && 容器.querySelector('[data-opt="2"]').disabled === false && 容器.querySelector('[data-opt="3"]').disabled === false && 容器.querySelector('[data-opt="4"]').disabled === false, 'β-A / β-B / β-C / β-D 均可选');
断言(容器.querySelectorAll('#mode-box [data-mode]').length === 2, '提供 AI 自由开局 / 预制开场直开双路径开关');

// 走完整流程：勾选 → 建档 → 存档 → 点 A
取('agree').checked = true;
取('agree').dispatchEvent(new dom.window.Event('change', { bubbles: true }));
点(取('btn-next-0'));
点(容器.querySelector('[data-go="2"]'));
点(容器.querySelector('[data-go="3"]'));
点(容器.querySelectorAll('#jobs .chip')[3]);   // 陷阱师
点(容器.querySelectorAll('#lives .chip')[5]);   // 剥金人
取('name').value = '格罗姆';
点(取('btn-save'));
点(容器.querySelector('[data-opt="1"]'));
await new Promise((r) => setTimeout(r, 30));

断言(收到?.起点 === 'β-A', '点 A 得到 β-A');
断言(收到?.模式 === 'free', '默认走 AI 自由开局（世界书 [initvar] 拼接路径）');
断言(收到?.玩家段?.身份?.战斗职业 === '陷阱师', '战斗职业正确');
断言(收到?.玩家段?.身份?.生活职业 === '剥金人', '生活职业正确');
断言(收到?.玩家段?.技能?.length === 6, '技能 6 条（主职 3 + 生活 3）');
断言(收到?.玩家段?.技能?.[0]?.name === '陷阱拆除与设置', '首个技能符合职业包');

// 回归：切换至「预制开场直开」并选 β-D，透传 模式:'preset' 与 swipeId:4；M06 派生验证
句柄.销毁();
容器.innerHTML = '';
let 预制载荷 = null;
const 句柄Preset = 挂载(容器, { 配置, 写入: async (p) => { 预制载荷 = p; return { 模式: 'preset', swipeId: p.swipeId, 条目名: '[主角档案]' }; } });
取('agree').checked = true;
取('agree').dispatchEvent(new dom.window.Event('change', { bubbles: true }));
点(取('btn-next-0'));
点(容器.querySelector('[data-go="2"]'));
点(容器.querySelector('[data-go="4"]'));
点(容器.querySelector('[data-mode="preset"]'));
点(容器.querySelector('[data-opt="4"]'));
await new Promise((r) => setTimeout(r, 30));
断言(预制载荷?.模式 === 'preset' && 预制载荷?.起点 === 'β-D' && 预制载荷?.swipeId === 4, '预制模式点 D 透传 preset + β-D + swipeId=4');
const mockM06 = { 玩家: { 属性: { 体魄: 60, 学识: 50, 意志: 50, 魅力: 50 }, 技能: [] }, 世界: { 里程碑: { M06: true } } };
配置.initvar.派生(mockM06, null);
断言(mockM06.玩家.属性.意志 === 50 && mockM06.玩家.属性.魅力 === 50 && mockM06.玩家.金钱 === 6 && mockM06.饱食度 === 55 && mockM06.玩家.生命.最大HP === 50 && mockM06.玩家.生命.当前HP === 44 && mockM06.玩家.生命.最大MP === 38, 'β-D 自由建档派生不改意志/魅力，保留金钱6/饱食55/HP−6/MP重算');
const 选项文本 = 容器.querySelector('#opt-box').textContent;
断言(!容器.textContent.includes('缺食物，莱欧斯计划吃魔物') && !选项文本.includes('M06') && !选项文本.includes('意志 +5') && !选项文本.includes('全员') && 选项文本.includes('娜玛莉、坦斯、雅恩、卡卡和琪琪') && 选项文本.includes('卡布尔、霍尔姆、铃夏、米克贝尔、小黑和戴阿'), '向导已删除指定说明文字并列出C/D遇见角色全名');
断言(!配置.主角档案.正文('测试', {}, 'β-C').includes('全员') && !配置.主角档案.正文('测试', {}, 'β-D').includes('全员'), '主角档案 β-C/β-D 开局行不含「全员」');
句柄Preset.销毁();

// 回归：自 XSS 名字转义 + btn-new 补齐重置 side/desire
句柄.销毁();
容器.innerHTML = '';
const 句柄2 = 挂载(容器, { 配置 });
取('agree').checked = true;
取('agree').dispatchEvent(new dom.window.Event('change', { bubbles: true }));
点(取('btn-next-0'));
点(容器.querySelector('[data-go="2"]'));
点(取('btn-new'));
取('name').value = '<img src=x onerror=1>';
取('desire').value = '<b>测试</b>';
点(取('btn-save'));
点(容器.querySelector('[data-go="2"]'));
断言(容器.querySelectorAll('#arch-list img').length === 0 && 容器.querySelectorAll('#arch-list b').length === 0, '档案列表对名字与欲念做 HTML 转义');
断言(容器.querySelector('#arch-list .arch-n')?.textContent === '<img src=x onerror=1>', '档案名原文保留');
句柄2.销毁();

// 回归：原生向导顶部显示沉浸提示条且可一键切换，并清掉加载占位提示；沉浸内嵌模式不显示
const { 挂载迷宫饭向导 } = await import('../cards/manfan/app.js');
容器.innerHTML = '<p>正在载入建档向导…</p>';
let 进入沉浸次数 = 0;
window.__DMK_SHELL__ = { 进入沉浸: () => { 进入沉浸次数++; } };
const 句柄3 = 挂载迷宫饭向导(容器, { 内嵌: false, 预览: true });
const 顶条 = 容器.querySelector('.mf-im-tip');
断言(!容器.textContent.includes('正在载入建档向导'), '原生向导挂载后清除加载占位提示');
断言(!!顶条 && 容器.firstElementChild === 顶条 && 顶条.textContent.includes('全屏沉浸模式'), '原生首楼顶部显示沉浸模式提示条');
点(顶条.querySelector('.mf-im-tip-go'));
断言(进入沉浸次数 === 1, '点击「切到沉浸模式 →」调用宿主进入沉浸()');
句柄3.销毁();

容器.innerHTML = '';
const 句柄4 = 挂载迷宫饭向导(容器, { 内嵌: true, 预览: true });
断言(!容器.querySelector('.mf-im-tip'), '沉浸内嵌模式不显示顶部沉浸提示条');
句柄4.销毁();

console.log('\n通过 %d，失败 %d', 通过, 失败);
process.exit(失败 ? 1 : 0);
