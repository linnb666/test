# SoloSignal

SoloSignal 是一个面向独立开发者的本地优先项目机会验证看板。它帮助开发者在投入大量编码前，根据证据质量、痛点强度、紧急程度、付费意愿、可行性、差异化和执行风险来比较产品想法。

## 为什么需要它

Autonomous Project Lab 的第一轮迭代选择了一个能降低高杠杆失败风险的产品：避免在证据不足时盲目开工。这个 MVP 会把项目选择变成一个可重复流程：

1. 记录候选项目机会。
2. 关联证据和来源。
3. 用透明模型为每个机会评分。
4. 记录最终决策。
5. 导出适合 GitHub 的议题草案，用于下一轮竖切片开发。

## 本地运行

```bash
npm start
```

打开 `http://localhost:4173`。

这个 MVP 使用浏览器 API 和 Node 内置测试运行器，因此不需要安装依赖。

## 测试

```bash
npm test
```

## 部署

这是一个静态应用。任何静态托管服务都可以直接提供 `index.html` 和 `src/`。如果使用 GitHub Pages，可以从 `main` 分支发布仓库根目录。

## 项目系统

- [路线图](./ROADMAP.md)
- [里程碑](./docs/project/MILESTONES.md)
- [议题待办](./docs/project/ISSUES.md)
- [PRD](./docs/project/PRD.md)
- [决策日志](./docs/project/DECISION_LOG.md)
- [拉取请求记录](./docs/project/PULL_REQUESTS.md)
- [研究简报](./docs/project/RESEARCH.md)
- [架构说明](./docs/project/ARCHITECTURE.md)
- [知识库](./docs/project/KNOWLEDGE_BASE.md)
- [更新日志](./CHANGELOG.md)

## 状态

第 1 轮 MVP 已经可以本地使用、自动化测试和静态部署。
