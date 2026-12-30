# 赛博武侠 · `st-setup` 建档向导

- **挂载点**：`#cwx-setup`（同时在宿主窗口注册 `window.__CWX_SETUP_LOADER__`）
- **产物**：`dist/cyberwuxia.bundle.js`（由 `scripts/build.mjs` 自动构建并写入 `dist/manifest.json`）
- **零侵入设计**：不修改 `st-setup/src/` 任何核心文件，通过非枚举承载对象与 `initvar.派生` 组装动态字典和可空槽位。
- **开场双路径**：3 套预制开场（`preset-1` / `preset-2` / `preset-3`）与 `custom` 自定义开场共用同一套可编辑面板；预制开场同样支持自由调整五维、装备、四槽义体、功法、道具及最多 2 名开局在场角色。
- **头像预留槽**：开局在场角色卡片左侧预留 `44×44` 渐进式头像位，优先读取 `st-assets` 的 `portraits/<slug>.webp` 或 `/user/files/cyberwuxia/portraits/<slug>.webp`，无图时退化为带姓氏首字与势力色角的徽章占位。
- **本地预览**：直接用静态 HTTP 服务打开 `cards/cyberwuxia/preview.html`。
