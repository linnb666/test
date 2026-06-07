const STORAGE_KEY = "solosignal.opportunities.v1";

export function loadOpportunities(fallback) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

export function saveOpportunities(opportunities) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(opportunities));
}

export function clearOpportunities() {
  localStorage.removeItem(STORAGE_KEY);
}
