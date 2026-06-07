export const METRICS = [
  { key: "pain", label: "Pain", weight: 2 },
  { key: "urgency", label: "Urgency", weight: 1.3 },
  { key: "willingnessToPay", label: "Willingness to pay", weight: 1.4 },
  { key: "reach", label: "Reach", weight: 1.1 },
  { key: "feasibility", label: "Feasibility", weight: 1.2 },
  { key: "differentiation", label: "Differentiation", weight: 1 },
  { key: "maintenanceRisk", label: "Maintenance risk", weight: -1.2 },
  { key: "acquisitionRisk", label: "Acquisition risk", weight: -1 }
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
    name: "New opportunity",
    targetUser: "Solo developer",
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

  // Evidence is intentionally weighted separately so an exciting idea cannot outrank
  // a validated one without at least some external proof.
  const raw = weightedMetrics + evidenceStrength * 1.8;
  const minRaw = METRICS.filter((metric) => metric.weight < 0).reduce((sum, metric) => sum + metric.weight * 5, 0);
  const maxRaw = METRICS.filter((metric) => metric.weight > 0).reduce((sum, metric) => sum + metric.weight * 5, 0) + 9;
  const normalized = ((raw - minRaw) / (maxRaw - minRaw)) * 100;

  return Math.round(Math.min(100, Math.max(0, normalized)));
}

export function classifyOpportunity(score) {
  if (score >= 78) return "Build next";
  if (score >= 62) return "Validate more";
  if (score >= 45) return "Park";
  return "Reject";
}

export function createIssueMarkdown(opportunity) {
  const score = calculateOpportunityScore(opportunity);
  const status = classifyOpportunity(score);
  const evidence = opportunity.evidence?.length
    ? opportunity.evidence.map((item) => `- ${item.summary || "Evidence"} (${item.source || "source missing"})`).join("\n")
    : "- No evidence captured yet";

  return `## What to build
Build an MVP for **${opportunity.name}**.

Target user: ${opportunity.targetUser || "Unknown"}

Problem:
${opportunity.problem || "TBD"}

MVP:
${opportunity.mvp || "TBD"}

## Evidence
${evidence}

## Decision signal
- Score: ${score}/100
- Recommendation: ${status}
- Decision note: ${opportunity.decision || "TBD"}

## Acceptance criteria
- [ ] User can complete the core workflow without external services
- [ ] Evidence and decisions are documented before implementation
- [ ] Automated tests cover the scoring logic and export path
- [ ] README explains local run and deployment

## Blocked by
None - can start immediately`;
}

export function seedOpportunities() {
  return [
    createOpportunity({
      id: "solo-signal-mvp",
      name: "SoloSignal evidence board",
      targetUser: "Solo developers choosing an MVP idea",
      problem: "Solo builders often jump from idea to code without a durable evidence trail, making it hard to reject weak ideas or explain why a project deserves effort.",
      mvp: "A local-first board that scores opportunities, stores evidence, and exports issue-ready MVP slices.",
      decision: "Selected for iteration 1 because it is useful to this lab, static-deployable, and testable without paid infrastructure.",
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
          summary: "Startup postmortems repeatedly cite market need and demand validation as failure drivers.",
          source: "CB Insights startup failure research",
          credibility: 4,
          relevance: 5,
          recency: 4
        },
        {
          summary: "Developers use AI heavily, but trust in output accuracy remains low, creating demand for explicit verification workflows.",
          source: "Stack Overflow Developer Survey 2025",
          credibility: 5,
          relevance: 4,
          recency: 5
        }
      ]
    }),
    createOpportunity({
      id: "snippet-vault",
      name: "Local snippet vault for AI prompts",
      targetUser: "AI-assisted developers",
      problem: "Useful prompts, fixtures, and review checklists get lost across chats and repos.",
      mvp: "A searchable browser-only vault with tags and import/export.",
      decision: "Promising but less directly tied to project selection risk than SoloSignal.",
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
          summary: "AI-assisted workflows are widespread among developers.",
          source: "GitHub Octoverse 2025",
          credibility: 5,
          relevance: 3,
          recency: 5
        }
      ]
    })
  ];
}
