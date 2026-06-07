import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateEvidenceStrength,
  calculateOpportunityScore,
  classifyOpportunity,
  createIssueMarkdown
} from "../src/opportunity.js";

test("evidence strength increases with credible and relevant sources", () => {
  const weak = calculateEvidenceStrength([{ credibility: 1, relevance: 1, recency: 1 }]);
  const strong = calculateEvidenceStrength([{ credibility: 5, relevance: 5, recency: 5 }]);

  assert.ok(strong > weak);
});

test("strong validated opportunity outranks risky unsupported idea", () => {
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

test("classification maps scores to clear decision states", () => {
  assert.equal(classifyOpportunity(80), "Build next");
  assert.equal(classifyOpportunity(66), "Validate more");
  assert.equal(classifyOpportunity(50), "Park");
  assert.equal(classifyOpportunity(30), "Reject");
});

test("issue export includes the product signal and acceptance criteria", () => {
  const markdown = createIssueMarkdown({
    name: "Evidence board",
    targetUser: "Solo developer",
    problem: "Too many untested ideas",
    mvp: "Score evidence and export issues",
    decision: "Build first",
    metrics: {},
    evidence: [{ summary: "Developers need verification", source: "Survey", credibility: 5, relevance: 4, recency: 5 }]
  });

  assert.match(markdown, /Evidence board/);
  assert.match(markdown, /Acceptance criteria/);
  assert.match(markdown, /Score:/);
});
