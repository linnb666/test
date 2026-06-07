# SoloSignal

SoloSignal is a local-first opportunity validation board for solo developers. It helps a builder compare product ideas by evidence quality, pain, urgency, willingness to pay, feasibility, differentiation, and execution risk before writing a large codebase.

## Why this exists

The first Autonomous Project Lab iteration chose a product that reduces one of the highest-leverage failure modes: building before there is enough evidence. The MVP turns project selection into a repeatable workflow:

1. Capture candidate opportunities.
2. Attach evidence and sources.
3. Score each opportunity with a transparent model.
4. Record the decision.
5. Export a GitHub-ready issue draft for the next vertical slice.

## Run locally

```bash
npm start
```

Open `http://localhost:4173`.

No install step is required because the MVP uses browser APIs and Node's built-in test runner.

## Test

```bash
npm test
```

## Deploy

This is a static app. Any static host can serve `index.html` and `src/`. For GitHub Pages, publish the repository root from the `main` branch.

## Project System

- [Roadmap](./ROADMAP.md)
- [Milestones](./docs/project/MILESTONES.md)
- [Issue backlog](./docs/project/ISSUES.md)
- [PRD](./docs/project/PRD.md)
- [Decision log](./docs/project/DECISION_LOG.md)
- [Pull request log](./docs/project/PULL_REQUESTS.md)
- [Research brief](./docs/project/RESEARCH.md)
- [Architecture](./docs/project/ARCHITECTURE.md)
- [Knowledge base](./docs/project/KNOWLEDGE_BASE.md)
- [Changelog](./CHANGELOG.md)

## Status

Iteration 1 MVP is ready for local use, automated testing, and static deployment.
