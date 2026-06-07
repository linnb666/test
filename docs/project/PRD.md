# Product Requirements Document

## Product

SoloSignal

## Target User

Solo developers and small indie builders who need to decide which software idea deserves the next build cycle.

## Problem

Solo builders often move directly from inspiration to implementation. Without a consistent evidence trail, they struggle to compare ideas, reject weak opportunities, or explain why a project is worth continued effort.

## MVP Scope

In scope:
- Opportunity cards.
- Editable problem, target user, MVP, and decision fields.
- Transparent score based on demand, feasibility, differentiation, evidence, and risk.
- localStorage persistence.
- GitHub issue Markdown export.
- Automated tests for scoring and export logic.

Out of scope:
- Accounts.
- Backend storage.
- Direct GitHub API sync.
- AI-generated recommendations.
- Team collaboration.

## User Flow

1. User opens SoloSignal.
2. User reviews seeded opportunities or creates a new one.
3. User records problem, target user, MVP idea, evidence, and decision note.
4. User adjusts metrics.
5. User reads score and recommendation.
6. User exports a GitHub issue draft for the next vertical slice.

## Success Metrics

- A user can score an idea in less than 5 minutes.
- A user can export an issue draft without external services.
- Automated tests pass in CI.
- The first iteration can be deployed as a static site.

## Acceptance Criteria

- [x] App opens in a browser from a static server.
- [x] Opportunity edits persist locally.
- [x] Score and recommendation update from metrics and evidence.
- [x] Issue export includes score, evidence, and acceptance criteria.
- [x] README explains run, test, and deploy steps.
