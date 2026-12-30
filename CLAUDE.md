# 项目工程约定

## 唯一验收命令
交付或提交前运行：
```bash
bash scripts/check.sh
```

## 关键隐性约束
1. **GitHub Pages 子路径兼容**：`vite.config.ts` 使用 `base: './'`，所有静态资源（`./media/...`、`./icons/...`、`./manifest.webmanifest`、`./sw.js`）必须保持相对路径，不得写死根路径 `/`。
2. **纯前端离线与 IndexedDB**：零后端依赖，用户收藏、阅读进度与个人笔记全部落盘至浏览器 `IndexedDB`（`anti_rightist_1957_archive_db`），不可依赖远端 API。
3. **史料与影像真实性红线**：严禁伪造历史文献原文、统计数字或 AI 生成历史照片；`public/media/` 仅收录经核验的公有领域真实历史影像并随 `public/sw.js` 离线缓存；统计数据必须附带 `statTime`、`scope`、`definition`、`source`。
4. **GitHub 部署账号**：仅允许推送至 `xiaguowei-simon` 账号名下仓库。
