export const METRICS = [
  { key: "pain", label: "痛点强度", weight: 2 },
  { key: "urgency", label: "紧急程度", weight: 1.3 },
  { key: "willingnessToPay", label: "付费意愿", weight: 1.4 },
  { key: "reach", label: "触达规模", weight: 1.1 },
  { key: "feasibility", label: "实现可行性", weight: 1.2 },
  { key: "differentiation", label: "差异化", weight: 1 },
  { key: "maintenanceRisk", label: "维护风险", weight: -1.2 },
  { key: "acquisitionRisk", label: "获客风险", weight: -1 }
];

export const DEFAULT_METRICS = Object.freeze({
  pain: 3,
  urgency: 3,
  willingnessToPay: 2,
  reach: 3,
  feasibility: 4,
  differentiation: 3,
  maintenanceRisk: 2,
  acquisitionRisk: 3
});

export function clampScore(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return 0;
  return Math.min(5, Math.max(0, number));
}

export function createOpportunity(overrides = {}) {
  return {
    id: crypto.randomUUID(),
    name: "新项目机会",
    targetUser: "独立开发者",
    problem: "",
    mvp: "",
    decision: "",
    metrics: { ...DEFAULT_METRICS },
    evidence: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ...overrides
  };
}

export function scoreEvidenceItem(item) {
  const credibility = clampScore(item?.credibility ?? 0);
  const relevance = clampScore(item?.relevance ?? 0);
  const recency = clampScore(item?.recency ?? 0);
  return Math.round(((credibility * 0.45 + relevance * 0.4 + recency * 0.15) / 5) * 100);
}

export function calculateEvidenceStrength(evidence = []) {
  if (!evidence.length) return 0;
  const average = evidence.reduce((sum, item) => sum + scoreEvidenceItem(item), 0) / evidence.length;
  const breadthBonus = Math.min(15, evidence.length * 3);
  return clampScore(((average + breadthBonus) / 100) * 5);
}

export function calculateOpportunityScore(opportunity) {
  const metrics = { ...DEFAULT_METRICS, ...(opportunity?.metrics ?? {}) };
  const evidenceStrength = calculateEvidenceStrength(opportunity?.evidence ?? []);
  const weightedMetrics = METRICS.reduce((sum, metric) => {
    return sum + clampScore(metrics[metric.key]) * metric.weight;
  }, 0);

  // 证据会单独加权，避免“听起来很激动人心”的想法在没有外部证明时超过已验证机会。
  const raw = weightedMetrics + evidenceStrength * 1.8;
  const minRaw = METRICS.filter((metric) => metric.weight < 0).reduce((sum, metric) => sum + metric.weight * 5, 0);
  const maxRaw = METRICS.filter((metric) => metric.weight > 0).reduce((sum, metric) => sum + metric.weight * 5, 0) + 9;
  const normalized = ((raw - minRaw) / (maxRaw - minRaw)) * 100;

  return Math.round(Math.min(100, Math.max(0, normalized)));
}

export function classifyOpportunity(score) {
  if (score >= 78) return "优先开发";
  if (score >= 62) return "继续验证";
  if (score >= 45) return "暂缓";
  return "放弃";
}

export function createIssueMarkdown(opportunity) {
  const score = calculateOpportunityScore(opportunity);
  const status = classifyOpportunity(score);
  const evidence = opportunity.evidence?.length
    ? opportunity.evidence.map((item) => `- ${item.summary || "证据"}（${item.source || "缺少来源"}）`).join("\n")
    : "- 暂无证据";

  return `## 要构建什么
为 **${opportunity.name}** 构建 MVP。

目标用户：${opportunity.targetUser || "未知"}

问题：
${opportunity.problem || "待补充"}

MVP:
${opportunity.mvp || "待补充"}

## 证据
${evidence}

## 决策信号
- 评分：${score}/100
- 建议：${status}
- 决策记录：${opportunity.decision || "待补充"}

## 验收标准
- [ ] 用户无需外部服务即可完成核心流程
- [ ] 实现前已经记录证据和决策
- [ ] 自动化测试覆盖评分逻辑和导出路径
- [ ] README 说明本地运行和部署方式

## 阻塞项
无，可以立即开始`;
}

export function seedOpportunities() {
  return [
    createOpportunity({
      id: "solo-signal-mvp",
      name: "SoloSignal 证据看板",
      targetUser: "正在选择 MVP 想法的独立开发者",
      problem: "独立开发者常常从想法直接跳到写代码，缺少持久的证据链，因此很难放弃弱想法，也很难解释为什么某个项目值得投入。",
    mvp: "一个本地优先的看板，用于为机会评分、保存证据，并导出可用于议题的 MVP 竖切片。",
      decision: "选择它作为第 1 轮迭代，是因为它对本实验室本身有用、可以静态部署，并且不依赖付费基础设施也能测试。",
      metrics: {
        pain: 4,
        urgency: 3,
        willingnessToPay: 3,
        reach: 3,
        feasibility: 5,
        differentiation: 3,
        maintenanceRisk: 1,
        acquisitionRisk: 3
      },
      evidence: [
        {
          summary: "创业失败复盘反复指出，市场需求不足和需求验证薄弱是失败驱动因素。",
          source: "CB Insights 创业失败研究",
          credibility: 4,
          relevance: 5,
          recency: 4
        },
        {
          summary: "开发者大量使用 AI，但对输出准确性的信任仍然偏低，因此需要明确的验证流程。",
          source: "Stack Overflow 2025 开发者调查",
          credibility: 5,
          relevance: 4,
          recency: 5
        }
      ]
    }),
    createOpportunity({
      id: "snippet-vault",
      name: "AI 提示词本地片段库",
      targetUser: "使用 AI 辅助开发的开发者",
      problem: "有用的提示词、测试夹具和评审清单分散在聊天和仓库中，容易丢失。",
      mvp: "一个仅在浏览器中运行的可搜索片段库，支持标签和导入导出。",
      decision: "有潜力，但与项目选择风险的关联不如 SoloSignal 直接。",
      metrics: {
        pain: 3,
        urgency: 2,
        willingnessToPay: 2,
        reach: 4,
        feasibility: 4,
        differentiation: 2,
        maintenanceRisk: 2,
        acquisitionRisk: 4
      },
      evidence: [
        {
          summary: "AI 辅助工作流已经在开发者中广泛普及。",
          source: "GitHub Octoverse 2025",
          credibility: 5,
          relevance: 3,
          recency: 5
        }
      ]
    })
  ];
}
