# QA Plan

## Automated Tests

- Scoring ranks strong validated opportunities above risky unsupported ideas.
- Evidence strength increases when evidence is credible, relevant, and recent.
- Classification thresholds map scores to decision states.
- Issue export contains the core product signal and acceptance criteria.

## Manual Checks

- Start the static server with `npm start`.
- Open `http://localhost:4173`.
- Select the seeded SoloSignal opportunity.
- Move sliders and confirm card score changes.
- Edit text fields, save, refresh, and confirm persistence.
- Export issue draft and confirm dialog content.
- Reset demo data and confirm seeded state returns.

## Edge Cases

- Empty evidence list.
- Missing metric values.
- One remaining opportunity cannot be deleted.
- Browser localStorage contains invalid JSON.
