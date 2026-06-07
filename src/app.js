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
  issueOutput: document.querySelector("#issue-output")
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

function renderList() {
  elements.list.innerHTML = "";
  const sorted = [...state.opportunities].sort((a, b) => calculateOpportunityScore(b) - calculateOpportunityScore(a));

  for (const opportunity of sorted) {
    const score = calculateOpportunityScore(opportunity);
    const button = document.createElement("button");
    button.type = "button";
    button.className = `opportunity-card ${opportunity.id === state.selectedId ? "selected" : ""}`;
    button.innerHTML = `
      <span class="score">${score}</span>
      <span>
        <strong>${escapeHtml(opportunity.name)}</strong>
        <small>${escapeHtml(classifyOpportunity(score))} - ${escapeHtml(opportunity.targetUser || "Unknown user")}</small>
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
    const wrapper = document.createElement("label");
    wrapper.className = "metric";
    wrapper.innerHTML = `
      <span>${escapeHtml(metric.label)}</span>
      <input name="${metric.key}" type="range" min="0" max="5" step="1" value="${opportunity.metrics[metric.key] ?? 0}" />
      <output>${opportunity.metrics[metric.key] ?? 0}</output>
    `;
    const input = wrapper.querySelector("input");
    const output = wrapper.querySelector("output");
    input.addEventListener("input", () => {
      output.value = input.value;
      opportunity.metrics[metric.key] = Number(input.value);
      opportunity.updatedAt = new Date().toISOString();
      persist();
      renderList();
    });
    elements.metricGrid.append(wrapper);
  }

  renderEvidence(opportunity);
}

function renderEvidence(opportunity) {
  elements.evidenceList.innerHTML = "";
  if (!opportunity.evidence.length) {
    const empty = document.createElement("p");
    empty.className = "muted";
    empty.textContent = "No evidence yet.";
    elements.evidenceList.append(empty);
    return;
  }

  opportunity.evidence.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "evidence-row";
    row.innerHTML = `
      <input aria-label="Evidence summary" value="${escapeAttribute(item.summary ?? "")}" />
      <input aria-label="Evidence source" value="${escapeAttribute(item.source ?? "")}" />
      <button type="button" aria-label="Remove evidence">Remove</button>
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
    name: `Opportunity ${state.opportunities.length + 1}`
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

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function escapeAttribute(value) {
  return escapeHtml(value).replace(/`/g, "&#96;");
}

function render() {
  renderList();
  renderEditor();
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
