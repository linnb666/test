# Decision Log

## 2026-06-07 - Use role workbench instead of background subagents

Decision:
Maintain CEO, Research, Product, Architect, Developer, QA, and Reviewer outputs in project documents during iteration 1.

Reason:
The current tool surface exposed background thread creation but not a matching read-thread tool in this turn. Creating unreadable subagents would reduce traceability.

## 2026-06-07 - Select SoloSignal

Decision:
Build a local-first opportunity validation board.

Reason:
This option best satisfies the lab principles: real user scenario, low implementation cost, testability, deployability, and direct value for future project selection.

Alternatives considered:
- Prompt/snippet vault: feasible, but differentiation risk is higher.
- Release-note generator: useful, but needs deeper repository integration for a compelling MVP.

## 2026-06-07 - Avoid framework dependencies

Decision:
Use browser JavaScript modules, CSS, and Node's built-in test runner.

Reason:
The first release should be runnable without package installation, network access, or build tooling. This improves reproducibility and makes static deployment straightforward.

## 2026-06-07 - Export issue Markdown before direct GitHub sync

Decision:
Ship manual issue export in M1 and plan direct GitHub sync for M3.

Reason:
Manual export is enough to complete the evidence-to-issue loop while avoiding auth complexity in the first release.
