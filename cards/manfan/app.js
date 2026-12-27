// ============================================================
// 迷宫饭 · 首楼入口（外链）
//
// 首楼那条正则只做一件事：把 `【开局向导】` 换成
//   <div id="mf-setup"></div> + 一行 import()
// 界面、配置、模板、技能包全在本仓库，改完推仓库即可，不用重导卡。
//
// 挂载点就在首楼 DOM 里，所以是「真同层」——不是挂到 body 上的浮层。
// ============================================================

import { 配置 } from './config.js';
import { 模板, 模板版本 } from './templates.js';
import { createSetup } from '../../src/setup-entry.js';
import { 挂载 } from '../../src/wizard.js';

const 挂载点ID = 'mf-setup';

function 找挂载点() {
  return document.getElementById(挂载点ID);
}

function 找宿主窗() {
  try {
    if (window.parent && window.parent !== window && window.parent.document) return window.parent;
  } catch (e) { /* 跨域退回自身 */ }
  return window;
}

function 挂模式衔接条(容器) {
  容器.addEventListener('setup:done', function () {
    try {
      if (容器.querySelector('.mf-mode-pick')) return;
      const 条 = document.createElement('div');
      条.className = 'mf-mode-pick';
      条.style.cssText = 'margin:10px 0 0;padding:10px 12px;border:1px solid #c9b998;'
        + 'background:#f7f1e3;color:#2f261e;display:flex;flex-wrap:wrap;'
        + 'align-items:center;justify-content:space-between;gap:8px;'
        + 'font:13px/1.5 -apple-system,"PingFang SC","Noto Sans SC",sans-serif';

      const 文 = document.createElement('span');
      文.textContent = '建档已完成，选择接下来的阅读界面：';
      条.appendChild(文);

      const 组 = document.createElement('span');
      组.style.cssText = 'display:inline-flex;gap:8px;flex-wrap:wrap';

      const 留 = document.createElement('button');
      留.type = 'button';
      留.textContent = '继续原生界面';
      留.style.cssText = 'padding:5px 11px;border:1px solid #9f8d6f;background:transparent;'
        + 'color:#3d3227;font:600 12.5px/1.2 sans-serif;cursor:pointer';
      留.addEventListener('click', function () {
        if (条.parentNode) 条.parentNode.removeChild(条);
      });

      const 进 = document.createElement('button');
      进.type = 'button';
      进.textContent = '进入沉浸模式 →';
      进.style.cssText = 'padding:5px 12px;border:0;background:#bd1f46;color:#fff8f5;'
        + 'font:700 12.5px/1.2 sans-serif;cursor:pointer';
      进.addEventListener('click', function () {
        const 宿主 = 找宿主窗();
        try { 宿主.localStorage.setItem('dmk:mode', 'immersion'); } catch (e) { /* 忽略 */ }
        try {
          if (宿主.__DMK_SHELL__ && typeof 宿主.__DMK_SHELL__.进入沉浸 === 'function') {
            宿主.__DMK_SHELL__.进入沉浸();
            return;
          }
        } catch (e) { /* 忽略 */ }
        文.textContent = '已记住沉浸模式偏好；若未自动切换，请点右侧面板顶部的「沉浸」。';
      });

      组.appendChild(留);
      组.appendChild(进);
      条.appendChild(组);
      容器.appendChild(条);
    } catch (e) {
      console.warn('[迷宫饭·向导] 挂载模式衔接条失败', e && e.message);
    }
  });
}

function 挂顶部沉浸提示条(容器) {
  try {
    if (!容器 || 容器.querySelector('.mf-im-tip')) return;
    const 条 = document.createElement('div');
    条.className = 'mf-im-tip';
    条.style.cssText = 'margin:0 0 10px;padding:9px 12px;border:1px solid #d8be79;'
      + 'background:#f9f1df;color:#352722;display:flex;flex-wrap:wrap;'
      + 'align-items:center;justify-content:space-between;gap:8px;'
      + 'font:13px/1.5 -apple-system,"PingFang SC","Noto Sans SC",sans-serif;border-radius:3px';

    const 文 = document.createElement('span');
    文.style.cssText = 'flex:1 1 220px;min-width:0';
    文.textContent = '本卡支持全屏沉浸模式（随时可点屏幕右侧悬浮锅图标 → 顶部「沉浸」切换）';
    条.appendChild(文);

    const 组 = document.createElement('span');
    组.style.cssText = 'display:inline-flex;align-items:center;gap:6px;flex:0 0 auto';

    const 进 = document.createElement('button');
    进.type = 'button';
    进.className = 'mf-im-tip-go';
    进.textContent = '切到沉浸模式 →';
    进.style.cssText = 'padding:5px 12px;border:0;background:#bd1f46;color:#fff8f5;'
      + 'font:700 12.5px/1.2 sans-serif;cursor:pointer;white-space:nowrap;border-radius:2px';
    进.addEventListener('click', function () {
      const 宿主 = 找宿主窗();
      try { 宿主.localStorage.setItem('dmk:mode', 'immersion'); } catch (e) { /* 忽略 */ }
      try {
        if (宿主.__DMK_SHELL__ && typeof 宿主.__DMK_SHELL__.进入沉浸 === 'function') {
          宿主.__DMK_SHELL__.进入沉浸();
          return;
        }
      } catch (e) { /* 忽略 */ }
      文.textContent = '已记住沉浸模式偏好；若未自动切换，请点右侧悬浮锅图标 → 顶部「沉浸」。';
    });

    const 关 = document.createElement('button');
    关.type = 'button';
    关.setAttribute('aria-label', '关闭提示');
    关.textContent = '×';
    关.style.cssText = 'width:26px;height:26px;padding:0;border:1px solid #c8c3b1;'
      + 'background:transparent;color:#625349;font:15px/1 sans-serif;cursor:pointer;border-radius:2px';
    关.addEventListener('click', function () {
      if (条.parentNode) 条.parentNode.removeChild(条);
    });

    组.appendChild(进);
    组.appendChild(关);
    条.appendChild(组);
    容器.insertBefore(条, 容器.firstChild || null);
  } catch (e) {
    console.warn('[迷宫饭·向导] 挂载顶部沉浸提示条失败', e && e.message);
  }
}

export function 挂载迷宫饭向导(目标容器, 选项 = {}) {
  if (!目标容器) return null;
  if (!选项.内嵌) 挂模式衔接条(目标容器);
  const setup = createSetup({ 配置, 模板, 模板版本 });
  const 句柄 = 挂载(目标容器, {
    配置,
    影子根: !!选项.影子根,
    内嵌: !!选项.内嵌,
    主题: 选项.主题 || '',
    文档: 选项.文档 || 目标容器.ownerDocument || document,
    预览: !!选项.预览,
    写入: async (载荷) => {
      const 结果 = await setup.写入(载荷);
      // 写完之后通知外层（原生显示衔接条；沉浸显示确认并等待首楼正文）
      目标容器.dispatchEvent(new CustomEvent('setup:done', { detail: 结果, bubbles: true }));
      return 结果;
    },
  });
  if (!选项.内嵌) 挂顶部沉浸提示条(目标容器);
  return 句柄;
}

function 注册宿主入口() {
  try {
    const 宿主 = 找宿主窗();
    宿主.__DMK_SETUP_LOADER__ = { 版本: 模板版本, 挂载: 挂载迷宫饭向导 };
    try { 宿主.dispatchEvent(new (宿主.Event || Event)('dmk-setup-ready')); } catch (e) {}
  } catch (e) { /* 跨域忽略 */ }
}

function 启动(容器) {
  注册宿主入口();
  挂载迷宫饭向导(容器, { 内嵌: false });
}

注册宿主入口();
const 容器 = 找挂载点();
if (容器) {
  启动(容器);
} else {
  // 正则可能在楼层渲染完成前就跑了；等一会儿再找一次
  let 次数 = 0;
  const 定时 = setInterval(() => {
    次数 += 1;
    const el = 找挂载点();
    if (el) { clearInterval(定时); 启动(el); }
    else if (次数 > 40) {
      clearInterval(定时);
      console.warn('[迷宫饭·向导] 首楼没有 #' + 挂载点ID + '，检查首楼正则是否生效');
    }
  }, 250);
}
