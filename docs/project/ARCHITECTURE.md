# 架构说明

## 假设

- MVP 用户是独立开发者。
- 第一个版本应避免账号、服务器、数据库和 API 密钥。
- 部署应适用于 GitHub Pages 或任何静态托管服务。

## 组件

- `index.html`：应用外壳。
- `src/app.js`：浏览器界面控制器和 DOM 渲染。
- `src/opportunity.js`：评分、分类、种子数据和议题导出。
- `src/storage.js`：localStorage 持久化。
- `tests/opportunity.test.mjs`：核心产品逻辑自动化测试。
- `scripts/serve.mjs`：轻量静态开发服务器。

## 数据流

1. 浏览器加载种子数据或已有 localStorage 数据。
2. 用户编辑一个项目机会。
3. 界面把完整机会列表保存到 localStorage。
4. 系统根据指标和证据重新计算评分。
5. 用户导出 GitHub 议题 Markdown 草案。

## 权衡

- 静态应用优于后端：发布更快、维护更低，但没有跨设备同步。
- 原生 JavaScript 优于框架：依赖更少、CI 更简单，但组件结构不如框架清晰。
- localStorage 优于 IndexedDB：足够支持 MVP 数据规模，但不适合大型证据库。

## 风险

- 浏览器可能清空 localStorage 数据。
- 第 1 轮没有真实 GitHub API 同步。
- 评分权重需要通过真实用户行为校准。
