import {
  METRICS,
  calculateOpportunityScore,
  classifyOpportunity,
  createIssueMarkdown,
  createOpportunity,
  seedOpportunities
} from "./opportunity.js";
import { clearOpportunities, loadOpportunities, saveOpportunities } from "./storage.js";

const state = {
  opportunities: loadOpportunities(seedOpportunities()),
  selectedId: "solo-signal-mvp"
};

const elements = {
  list: document.querySelector("#opportunity-list"),
  editor: document.querySelector("#editor"),
  empty: document.querySelector("#inspector-empty"),
  metricGrid: document.querySelector("#metric-grid"),
  evidenceList: document.querySelector("#evidence-list"),
  dialog: document.querySelector("#export-dialog"),
  issueOutput: document.querySelector("#issue-output"),
  scoreValue: document.querySelector("#score-value"),
  scoreLabel: document.querySelector("#score-label"),
  sideScore: document.querySelector("#side-score"),
  sideStatus: document.querySelector("#side-status"),
  opportunityCount: document.querySelector("#opportunity-count"),
  evidenceCount: document.querySelector("#evidence-count"),
  riskLevel: document.querySelector("#risk-level"),
  nextAction: document.querySelector("#next-action"),
  evidenceDensity: document.querySelector("#evidence-density"),
  selectedTitle: document.querySelector("#selected-title"),
  updatedAt: document.querySelector("#updated-at")
};

const fields = ["name", "targetUser", "problem", "mvp", "decision"].reduce((map, id) => {
  map[id] = document.querySelector(`#${id}`);
  return map;
}, {});

function selectedOpportunity() {
  return state.opportunities.find((item) => item.id === state.selectedId) ?? state.opportunities[0];
}

function persist() {
  saveOpportunities(state.opportunities);
}

function renderStats(opportunity = selectedOpportunity()) {
  const totalEvidence = state.opportunities.reduce((sum, item) => sum + item.evidence.length, 0);
  elements.opportunityCount.textContent = state.opportunities.length;
  elements.evidenceCount.textContent = totalEvidence;

  if (!opportunity) {
    elements.scoreValue.textContent = "0";
    elements.scoreLabel.textContent = "等待选择";
    elements.sideScore.textContent = "0";
    elements.sideStatus.textContent = "等待选择";
    elements.riskLevel.textContent = "未知";
    elements.nextAction.textContent = "先选择机会";
    elements.evidenceDensity.textContent = "0 条";
    return;
  }

  const score = calculateOpportunityScore(opportunity);
  const status = classifyOpportunity(score);
  elements.scoreValue.textContent = score;
  elements.scoreLabel.textContent = status;
  elements.sideScore.textContent = score;
  elements.sideStatus.textContent = status;
  elements.riskLevel.textContent = score >= 70 ? "可控" : score >= 50 ? "中等" : "偏高";
  elements.nextAction.textContent = actionForStatus(status);
  elements.evidenceDensity.textContent = `${opportunity.evidence.length} 条`;
  elements.selectedTitle.textContent = opportunity.name || "未命名机会";
  elements.updatedAt.textContent = formatUpdatedAt(opportunity.updatedAt);
}

function renderList() {
  elements.list.innerHTML = "";
  const sorted = [...state.opportunities].sort((a, b) => calculateOpportunityScore(b) - calculateOpportunityScore(a));

  for (const opportunity of sorted) {
    const score = calculateOpportunityScore(opportunity);
    const status = classifyOpportunity(score);
    const button = document.createElement("button");
    button.type = "button";
    button.className = `opportunity-card ${opportunity.id === state.selectedId ? "selected" : ""}`;
    button.innerHTML = `
      <span class="score">${score}</span>
      <span class="card-copy">
        <strong>${escapeHtml(opportunity.name)}</strong>
        <small>${escapeHtml(status)} · ${escapeHtml(opportunity.targetUser || "未知用户")}</small>
        <span class="progress" aria-hidden="true"><i style="width: ${score}%"></i></span>
      </span>
    `;
    button.addEventListener("click", () => {
      state.selectedId = opportunity.id;
      render();
    });
    elements.list.append(button);
  }
}

function renderEditor() {
  const opportunity = selectedOpportunity();
  elements.editor.classList.toggle("hidden", !opportunity);
  elements.empty.classList.toggle("hidden", Boolean(opportunity));
  if (!opportunity) return;

  for (const key of Object.keys(fields)) {
    fields[key].value = opportunity[key] ?? "";
  }

  elements.metricGrid.innerHTML = "";
  for (const metric of METRICS) {
    const value = opportunity.metrics[metric.key] ?? 0;
    const wrapper = document.createElement("label");
    wrapper.className = "metric";
    wrapper.innerHTML = `
      <span>
        <strong>${escapeHtml(metric.label)}</strong>
        <output>${value}</output>
      </span>
      <input name="${metric.key}" type="range" min="0" max="5" step="1" value="${value}" />
    `;
    const input = wrapper.querySelector("input");
    const output = wrapper.querySelector("output");
    input.addEventListener("input", () => {
      output.value = input.value;
      opportunity.metrics[metric.key] = Number(input.value);
      opportunity.updatedAt = new Date().toISOString();
      persist();
      renderList();
      renderStats(opportunity);
    });
    elements.metricGrid.append(wrapper);
  }

  renderEvidence(opportunity);
  renderStats(opportunity);
}

function renderEvidence(opportunity) {
  elements.evidenceList.innerHTML = "";
  if (!opportunity.evidence.length) {
    const empty = document.createElement("p");
    empty.className = "muted evidence-empty";
    empty.textContent = "还没有证据。先添加一条来源，再决定是否开工。";
    elements.evidenceList.append(empty);
    return;
  }

  opportunity.evidence.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "evidence-row";
    row.innerHTML = `
      <input aria-label="证据摘要" placeholder="证据摘要" value="${escapeAttribute(item.summary ?? "")}" />
      <input aria-label="证据来源" placeholder="来源" value="${escapeAttribute(item.source ?? "")}" />
      <button class="button ghost" type="button" aria-label="移除证据">移除</button>
    `;
    const [summaryInput, sourceInput] = row.querySelectorAll("input");
    summaryInput.addEventListener("input", () => updateEvidence(opportunity, index, "summary", summaryInput.value));
    sourceInput.addEventListener("input", () => updateEvidence(opportunity, index, "source", sourceInput.value));
    row.querySelector("button").addEventListener("click", () => {
      opportunity.evidence.splice(index, 1);
      opportunity.updatedAt = new Date().toISOString();
      persist();
      render();
    });
    elements.evidenceList.append(row);
  });
}

function updateEvidence(opportunity, index, key, value) {
  opportunity.evidence[index][key] = value;
  opportunity.updatedAt = new Date().toISOString();
  persist();
  renderList();
  renderStats(opportunity);
}

function saveForm(event) {
  event.preventDefault();
  const opportunity = selectedOpportunity();
  if (!opportunity) return;
  for (const key of Object.keys(fields)) {
    opportunity[key] = fields[key].value.trim();
  }
  opportunity.updatedAt = new Date().toISOString();
  persist();
  render();
}

function addOpportunity() {
  const opportunity = createOpportunity({
    name: `项目机会 ${state.opportunities.length + 1}`
  });
  state.opportunities.push(opportunity);
  state.selectedId = opportunity.id;
  persist();
  render();
}

function deleteSelected() {
  if (state.opportunities.length <= 1) return;
  state.opportunities = state.opportunities.filter((item) => item.id !== state.selectedId);
  state.selectedId = state.opportunities[0]?.id;
  persist();
  render();
}

function exportIssue() {
  const opportunity = selectedOpportunity();
  if (!opportunity) return;
  elements.issueOutput.value = createIssueMarkdown(opportunity);
  elements.dialog.showModal();
}

function resetDemoData() {
  clearOpportunities();
  state.opportunities = seedOpportunities();
  state.selectedId = "solo-signal-mvp";
  persist();
  render();
}

function actionForStatus(status) {
  return {
    优先开发: "进入下一轮构建",
    继续验证: "补充证据",
    暂缓: "降低范围或等待",
    放弃: "停止投入"
  }[status] ?? "先选择机会";
}

function formatUpdatedAt(value) {
  if (!value) return "未保存";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "未保存";
  return `更新于 ${date.toLocaleDateString("zh-CN", { month: "2-digit", day: "2-digit" })}`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function escapeAttribute(value) {
  return escapeHtml(value).replace(/`/g, "&#96;");
}

function render() {
  renderList();
  renderEditor();
  renderStats();
}

document.querySelector("#add-opportunity").addEventListener("click", addOpportunity);
document.querySelector("#reset-demo").addEventListener("click", resetDemoData);
document.querySelector("#delete-opportunity").addEventListener("click", deleteSelected);
document.querySelector("#export-issue").addEventListener("click", exportIssue);
document.querySelector("#add-evidence").addEventListener("click", () => {
  const opportunity = selectedOpportunity();
  opportunity.evidence.push({
    summary: "",
    source: "",
    credibility: 3,
    relevance: 3,
    recency: 3
  });
  persist();
  render();
});
document.querySelector("#close-dialog").addEventListener("click", () => elements.dialog.close());
document.querySelector("#copy-issue").addEventListener("click", async () => {
  await navigator.clipboard.writeText(elements.issueOutput.value);
});
elements.editor.addEventListener("submit", saveForm);

render();
