# Architecture

## Assumptions

- MVP users are solo developers working alone.
- The first version should avoid accounts, servers, databases, and API keys.
- Deployment should work on GitHub Pages or any static host.

## Components

- `index.html`: application shell.
- `src/app.js`: browser UI controller and DOM rendering.
- `src/opportunity.js`: scoring, classification, seed data, and issue export.
- `src/storage.js`: localStorage persistence.
- `tests/opportunity.test.mjs`: automated tests for core product logic.
- `scripts/serve.mjs`: tiny static development server.

## Data Flow

1. Browser loads seed data or existing localStorage data.
2. User edits an opportunity.
3. UI persists the full opportunity list to localStorage.
4. Score is recalculated from metrics and evidence.
5. User exports issue Markdown for GitHub tracking.

## Tradeoffs

- Static app over backend: faster deployment and lower maintenance, but no cross-device sync.
- Vanilla JavaScript over framework: fewer dependencies and simpler CI, but less component structure.
- localStorage over IndexedDB: enough for MVP data size, but less suitable for large evidence archives.

## Risks

- localStorage data can be cleared by the browser.
- No real GitHub API sync in iteration 1.
- Scoring weights need calibration from actual user behavior.
