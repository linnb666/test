import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateEvidenceStrength,
  calculateOpportunityScore,
  classifyOpportunity,
  createIssueMarkdown
} from "../src/opportunity.js";

test("可信且相关的证据会提高证据强度", () => {
  const weak = calculateEvidenceStrength([{ credibility: 1, relevance: 1, recency: 1 }]);
  const strong = calculateEvidenceStrength([{ credibility: 5, relevance: 5, recency: 5 }]);

  assert.ok(strong > weak);
});

test("经过验证的强机会会高于高风险且缺少证据的想法", () => {
  const strong = {
    metrics: {
      pain: 5,
      urgency: 4,
      willingnessToPay: 4,
      reach: 4,
      feasibility: 5,
      differentiation: 4,
      maintenanceRisk: 1,
      acquisitionRisk: 1
    },
    evidence: [{ credibility: 5, relevance: 5, recency: 5 }]
  };
  const weak = {
    metrics: {
      pain: 2,
      urgency: 1,
      willingnessToPay: 1,
      reach: 2,
      feasibility: 2,
      differentiation: 1,
      maintenanceRisk: 5,
      acquisitionRisk: 5
    },
    evidence: []
  };

  assert.ok(calculateOpportunityScore(strong) > calculateOpportunityScore(weak));
});

test("分类函数会把分数映射成清晰的决策状态", () => {
  assert.equal(classifyOpportunity(80), "优先开发");
  assert.equal(classifyOpportunity(66), "继续验证");
  assert.equal(classifyOpportunity(50), "暂缓");
  assert.equal(classifyOpportunity(30), "放弃");
});

test("议题导出会包含产品信号和验收标准", () => {
  const markdown = createIssueMarkdown({
    name: "证据看板",
    targetUser: "独立开发者",
    problem: "未经验证的想法太多",
    mvp: "为证据评分并导出议题",
    decision: "先开发",
    metrics: {},
    evidence: [{ summary: "开发者需要验证流程", source: "调查", credibility: 5, relevance: 4, recency: 5 }]
  });

  assert.match(markdown, /证据看板/);
  assert.match(markdown, /验收标准/);
  assert.match(markdown, /评分：/);
});
