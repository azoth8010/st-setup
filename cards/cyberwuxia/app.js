// ============================================================
// 赛博武侠 · 首楼建档向导入口
// 挂载点：#cwx-setup
// ============================================================

import { 配置 } from './config.js';
import { 模板, 模板版本 } from './templates.js';
import { 挂载赛博武侠界面 } from './ui.js';
import { createSetup } from '../../src/setup-entry.js';

const 挂载点ID = 'cwx-setup';

function 找挂载点() {
  return document.getElementById(挂载点ID);
}

function 找宿主窗() {
  try {
    if (window.parent && window.parent !== window && window.parent.document) return window.parent;
  } catch (e) { /* 跨域退回自身 */ }
  return window;
}

export function 挂载赛博武侠向导(目标容器, 选项 = {}) {
  if (!目标容器) return null;
  const setup = createSetup({ 配置, 模板, 模板版本 });
  return 挂载赛博武侠界面(目标容器, {
    文档: 选项.文档 || 目标容器.ownerDocument || document,
    预览: !!选项.预览,
    写入: async (载荷) => {
      const 结果 = await setup.写入(载荷);
      目标容器.dispatchEvent(new CustomEvent('setup:done', { detail: 结果, bubbles: true }));
      return 结果;
    },
  });
}

function 注册宿主入口() {
  try {
    const 宿主 = 找宿主窗();
    宿主.__CWX_SETUP_LOADER__ = { 版本: 模板版本, 挂载: 挂载赛博武侠向导 };
    try { 宿主.dispatchEvent(new (宿主.Event || Event)('cwx-setup-ready')); } catch (e) {}
  } catch (e) { /* 跨域忽略 */ }
}

function 启动(容器) {
  注册宿主入口();
  挂载赛博武侠向导(容器, { 预览: false });
}

注册宿主入口();
const 容器 = 找挂载点();
if (容器) {
  启动(容器);
} else {
  let 次数 = 0;
  const 定时 = setInterval(() => {
    次数 += 1;
    const el = 找挂载点();
    if (el) { clearInterval(定时); 启动(el); }
    else if (次数 > 40) {
      clearInterval(定时);
      console.warn('[赛博武侠·向导] 首楼未找到 #' + 挂载点ID + '，请检查首楼正则是否生效');
    }
  }, 250);
}
