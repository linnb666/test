# ADR 0001 - Static Local-First MVP

## Status

Accepted

## Context

The lab needs a useful product that can be implemented, tested, and deployed quickly by a single developer. The product should not require private API keys or paid infrastructure for the first release.

## Decision

Build SoloSignal as a static local-first web app using HTML, CSS, browser JavaScript modules, localStorage, and Node's built-in test runner.

## Consequences

Positive:
- Fast to run and deploy.
- Low maintenance burden.
- Tests do not require network access.
- Users can try it without signup.

Negative:
- No multi-device sync.
- No built-in GitHub issue publishing yet.
- Browser storage is not a durable database.
