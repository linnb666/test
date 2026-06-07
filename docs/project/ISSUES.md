# Issue Backlog

These issues are written as vertical slices so each one is independently demoable.

## 1. Evidence board MVP

Type: AFK
Blocked by: None

What to build:
Create a browser-based board where a solo developer can view opportunity cards, select one, edit the problem/MVP/decision fields, adjust metrics, and see an updated recommendation.

Acceptance criteria:
- [x] User can edit an opportunity.
- [x] User sees score and recommendation.
- [x] Data persists locally after refresh.
- [x] Core scoring logic is tested.

## 2. GitHub issue export

Type: AFK
Blocked by: Issue 1

What to build:
Allow the user to export a selected opportunity as a Markdown issue draft containing evidence, score, decision, and acceptance criteria.

Acceptance criteria:
- [x] Export includes opportunity name, user, problem, MVP, evidence, and score.
- [x] Export text can be copied.
- [x] Export logic is covered by tests.

## 3. Evidence calibration

Type: AFK
Blocked by: Issue 1

What to build:
Add richer evidence types and calibrate the score model with user feedback.

Acceptance criteria:
- [ ] Evidence can be categorized.
- [ ] Score explanation shows how each category contributes.
- [ ] At least five real opportunities are scored and reviewed.

## 4. GitHub sync

Type: HITL
Blocked by: Issue 2

What to build:
Publish exported issue drafts directly to GitHub after the user provides an authentication path.

Acceptance criteria:
- [ ] User can configure a repository.
- [ ] App can create a GitHub issue.
- [ ] Failure states are visible and recoverable.
