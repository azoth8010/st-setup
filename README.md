# st-setup

SillyTavern 的角色卡自用**建档引擎**。一套「开局向导 + 变量初始化 + 主角档案 + 第一条消息」的通用实现，多张卡共用，卡里只放数据与 URL。

**核心原则：引擎住在这里，数据住在卡里。**

- 引擎（本仓库）：`怎么建档` —— 写世界书、校验、回滚、发消息
- 配置（每卡一份）：`这张卡填什么` —— 白名单、派生公式、固定键、两种正文
- 数据（不进仓库）：`这张卡是什么` —— 模板 YAML、技能包、锚点文案

改向导不用重新导卡，不用开新档。

---

## 它解决什么

SillyTavern 卡的开场通常有三种做法，都有各自的坑：

| 做法 | 坑 |
|---|---|
| 预写两三条开场白 | 改一句要重写全篇；玩家没得选 |
| 开场里塞 HTML 表单，前端写进 `stat_data` | 两份数据各自维护；重读会清空变量 |
| 让 AI 第一轮「记住你填的」 | 模型会漏、会编 |

这套的做法：**建档即写入**。玩家点完，脚本把 initvar 条目整条替换、重读变量、写主角档案、发一条自述消息，再让 AI 接第一段。

---

## 目录

```
src/                      引擎（不含任何一张卡的名词）
├── worldbook-util.js     世界书操作：列书 / 扫条目 / 删 / 改名 / 建 / 摘牌写入
├── initvar-write.js      写 initvar 条目（白名单 + 派生 + 固定键验收）
├── profile-write.js      写主角档案（常驻条目）
├── setup-message.js      发建档消息 + /trigger + 幂等标记
├── setup-entry.js        createSetup()：把上面三件串起来
├── wizard.js             开局向导外壳（样式 + 结构 + 五步流程）
└── config.js             配置形状与必填校验

cards/
├── _template/            新卡骨架，照抄改
└── manfan/               迷宫饭：config.js + skills.js + templates.js + app.js（首楼入口）

preview/
├── index.html            通用预览页：?config=../cards/<卡>/config.js
└── boot.js               挂载 + 假写入 + 打印载荷

scripts/
└── build.mjs             esbuild 单文件打包与 dist/manifest.json 生成

dist/
├── manfan.bundle.js      迷宫饭建档入口单文件 ESM 打包产物
└── manifest.json         SHA-256 与 templateVersion 校验清单

.github/workflows/ci.yml  GitHub Actions 自动构建与测试

test/
├── smoke.mjs             最小配置的引擎冒烟测试
├── wizard.mjs            向导外壳的 DOM 测试
└── wizard-manfan.mjs     用真实卡的配置挂载一次
```

### Shadow DOM 内嵌模式（v1.1.0）

`cards/manfan/app.js` 启动时会在宿主窗注册 `window.__DMK_SETUP_LOADER__` 并派发 `dmk-setup-ready`。沉浸模式可直接调用 `挂载(容器, { 影子根: true, 内嵌: true, 主题 })`，在 Shadow DOM 中挂载带 `data-embed="1"` 轻量换肤的向导（不影响原生 `#0` 羊皮纸外观），日 / 夜主题实时同步，建档完成后派发 `setup:done` 并自动退场。

---

## 用法

首楼走外链，卡里只放一行：

```html
<div id="mf-setup"></div>
<script type="module">import('…/st-setup@<commit>/cards/manfan/app.js')</script>
```

`cards/manfan/app.js` 会找容器、建 setup、挂向导。也可以直接调引擎：

```js
import { createSetup } from 'https://testingcf.jsdelivr.net/gh/azoth8010/st-setup@<commit>/src/setup-entry.js';
import { 配置 } from './config.js';          // 本卡的配置
import { 模板, 模板版本 } from './templates.js';  // 本卡的三份 initvar 常量

const setup = createSetup({ 配置, 模板, 模板版本 });

// 挂载向导（容器通常是首楼消息里的 div）
挂载(容器, { 配置, 写入: setup.写入 });

// 也可以不挂界面，直接写
await setup.写入({ 名字: '格罗姆', 玩家段, 起点: 'β-B' });
```

`写入()` 内部：

```
① 校验起点              → 不在 配置.锚点 里直接报错
② 写 initvar 条目        → 白名单填玩家段 → 派生 → 固定键验收 → 摘牌替换
③ 写主角档案             → 失败只告警，不阻断建档
④ 发建档消息 + /trigger  → 发过就跳过（chat 变量记标记）
```

---

## 仓库结构：公共约定 vs 每张卡

```
src/            引擎。只认键名与函数，不含任何一张卡的名词
cards/_template/ 新卡骨架，照抄改
cards/<卡名>/    某张卡的取值 + 现状说明（README）
```

`src/` 里的代码不认识「种族」「职业」这种词——它只认识**槽**（`race / job / life / side`）、
**属性组**、**额外字段**、**起点**这些结构。叫什么、放什么，全在卡里。

## 配置：引擎要什么

| 键 | 含义 |
|---|---|
| `卡名` | 日志前缀、备份键名里的标识 |
| `锚点` | 允许的起点键列表，必须与模板对象的键一致 |
| `initvar.标记` | 条目 comment 里用于识别的子串（默认 `[initvar]`） |
| `initvar.白名单` | 允许脚本写入的变量路径；名单外一律拒绝 |
| `initvar.派生(tree, 玩家)` | 派生值（上限、编号等）。**引擎不猜公式** |
| `initvar.固定键` | 固定键的名规则与合法状态（前缀 / 数量 / 四态 / 未触及） |
| `initvar.额外验收(tree)` | 本卡特有校验，抛错即中止 |
| `主角档案.条目名 / 位置 / 正文()` | 常驻条目怎么写、插在哪 |
| `消息.正文()` | 第一条消息怎么写 |
| `玩家段.骨架` | 玩家段的空壳（引擎只往里填，不自己造字段） |
| `玩家段.槽字段` | 四个槽各自写到哪个变量路径 |
| `玩家段.属性字段 / 技能字段` | 属性表与技能数组写到哪 |

挂界面时另需 `向导`：

| 键 | 含义 |
|---|---|
| `向导.声明` | 第一步的分段文字（`[{ h, p[] }]`） |
| `向导.起点` | 开场按钮：标记、名字、描述、映射的模板键、可置灰 |
| `向导.选项组` | 四个单选槽的标签、说明、选项 |
| `向导.属性` | 属性组的标签、键名、合计上限、单项区间 |
| `向导.额外字段` | 0 或 1 个自由文本字段（标签、说明、写入路径、长度上限） |
| `向导.技能包` | 槽值 → 技能与副业包；引擎按键名查表 |

最小骨架见 `cards/_template/config.js`；迷宫饭的实际取值见 `cards/manfan/README.md`。

## 设计上的几条硬规矩

**1. 先摘牌，再新建。**
替换条目不是「删了再建」，而是把旧条目改名成不含标记的名字（摘牌）→ 建新 → 成功后删掉摘牌那条。这样任何时刻都不会出现「零条目」或「两条并存」。

**2. 两条 initvar 会打架。**
MVU 扫的是**所有全局书 + 角色主书 + 附加书**里 comment 含 `[initvar]` 的条目，逐条往同一个对象里灌。所以必须全局唯一——引擎在写入前后各查一次。

**3. 重读之前先备份。**
「重新读取初始变量」会先清空再解析。带着坏模板去重读，玩家不是「建档失败」而是「变量全没了」。备份存 chat 变量，刷新仍在。

**4. 引擎不猜任何题材相关的东西。**
派生公式、字段名、正文措辞全在配置里。引擎只认路径和函数。

---

## 构建与测试

```bash
npm run build                    # 全量构建所有卡片并更新 dist/manifest.json
npm run build -- --card <slug>   # 仅构建指定卡片，保留他卡产物与 builtAt（如 --card manfan）
npm test                         # 跑全仓所有测试（含多卡配置校验）
node --check dist/manfan.bundle.js
```

每张卡的版本号独立维护在 `cards/<slug>/version.json`，`dist/manifest.json` 的 `artifacts.<slug>` 独立记录 `version`、`bytes`、`sha256`、`builtAt` 与 `templateVersion`（顶层字段镜像 `manfan` 以兼容已发老卡）。
`.github/workflows/ci.yml` 会在每次推送或 PR 到 `main` 时遍历校验所有 `artifacts` 的语法、字节数、SHA-256、独立 `version` 与正整数 `builtAt`。

## 多卡协作与防串台规范

- **目录隔离**：单卡开发只改 `cards/<slug>/`（含 `cards/<slug>/version.json`）；改动 `src/` 共享引擎或 `scripts/build.mjs` 前须评估影响面并跑**全量** `npm run build`。
- **按卡发版 Tag**：平时改单卡用 `npm run build -- --card <slug>`，新发版 Tag 统一使用 **`<slug>-vX.Y.Z`**（如 `manfan-v1.2.4`、`cyberwuxia-v0.1.0`）。
- **推前门禁**：先 `git pull --rebase` → 跑完**全仓** `npm test` → 核对未改卡片 `dist/<other>.bundle.js` 的 SHA-256 逐字节未变。
- **运行时隔离与清理**：每张卡的宿主挂载点、全局变量、样式作用域、`localStorage` 与事件名按卡独立前缀隔离，并在切卡（`CHAT_CHANGED`）与卸载（`pagehide`/`unload`）时清理实例、节点与监听。

---

## 与其他仓库的分工

| 仓库 | 负责 |
|---|---|
| **st-setup**（本仓库） | 建档：向导、变量初始化、主角档案、第一条消息 |
| st-frontend | 阅读：正文前端、状态栏、图鉴 |
| jinshouzhi | 变量管理器 UI |

一个仓库一件事，各自独立发版。

---

PolyForm Noncommercial License 1.0.0 · 2026 azoth8010

不得用于商业目的。全文见 `LICENSE`。
