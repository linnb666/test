# Research Brief

Date: 2026-06-07

## Evidence

1. CB Insights startup failure research continues to frame failed startup postmortems around preventable business risks, including insufficient demand and weak market fit signals.
2. Stack Overflow's 2025 Developer Survey reports that 84% of respondents use or plan to use AI tools in development, while trust in AI output accuracy is materially lower than usage.
3. GitHub Octoverse 2025 reports more than 180 million developers on GitHub and rapid growth in repository and pull request activity, meaning developer workflow tools have a large reachable audience.
4. GitHub's 2025 tooling analysis highlights that tools reducing friction and improving reliability are winning developer attention as AI-assisted development grows.

## Candidate Options

### A. SoloSignal evidence board

Pros:
- Directly attacks the "build before validation" risk.
- Useful for the current autonomous lab process.
- Static MVP is feasible for a single developer.
- Easy to test and deploy.

Cons:
- Crowded adjacent space around startup planning tools.
- Initial version depends on disciplined user input.

Cost:
- Low technical cost.
- Medium product-design cost.

Risk:
- Main risk is weak acquisition, not implementation.

### B. AI prompt/snippet vault

Pros:
- Clear developer pain as AI usage grows.
- Static MVP is feasible.

Cons:
- Many notes and snippet tools already exist.
- Harder to prove willingness to pay.

Cost:
- Low.

Risk:
- Differentiation risk is high.

### C. Local changelog and release-note generator

Pros:
- Clear GitHub workflow fit.
- Can be automated later.

Cons:
- Requires deeper repository integration to feel valuable.
- Less directly connected to opportunity selection.

Cost:
- Medium.

Risk:
- Quality depends on parsing commits and PR context.

## Decision

Build SoloSignal first.

Reason:
The selected project is valuable to the lab itself, evidence-driven, feasible for one developer, testable without external services, and deployable as a static site. It gives future iterations a better way to reject weak ideas before code is written.

## Sources

- https://www.cbinsights.com/research/startup-failure-reasons-top/
- https://survey.stackoverflow.co/2025/ai
- https://github.blog/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/
- https://github.blog/news-insights/octoverse/what-the-fastest-growing-tools-reveal-about-how-software-is-being-built/
