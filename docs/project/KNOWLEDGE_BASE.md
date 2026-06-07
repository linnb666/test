# Knowledge Base

## Retrospective - Iteration 1

Correct decisions:
- Static local-first delivery kept scope small and deployment simple.
- Building the evidence board first improved the lab's own future decision quality.
- Keeping scoring logic separate from the DOM made tests straightforward.

Incorrect or weak decisions:
- The first MVP cannot publish issues directly to GitHub.
- Evidence entries are too simple; credibility, relevance, and recency are hidden in the UI for now.

Process inefficiencies:
- GitHub workflow artifacts had to be represented in Markdown before remote issue access was confirmed.

Optimizations for next iteration:
- Add JSON import/export before more complex sync.
- Add visible score breakdowns so users understand recommendations.
- Use generated issue drafts as the source for real GitHub issues once repository authentication is available.
