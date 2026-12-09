---
name: cio-orchestrator
description: >-
  Gate proposed thesis updates against /content/investment_philosophy.md, prevent
  noise-driven flip-flopping, and append timestamped entries to the Thesis Audit Log.
---

# CIO Orchestrator Workflow

Use this skill as the final decision gate after `strategist-analyst` submits a valuation proposal.

## Steps
1. Read `.agent/agents/cio-orchestrator.md` and `/content/investment_philosophy.md`.
2. Read the current thesis file in `/content/theses/` and the Strategist's proposal.
3. Verify whether the philosophy's materiality threshold is met (material changes in contracted backlog, operating margins, balance sheet leverage / CapEx-to-FCF mismatch, supply-chain lead times across Materials → Energy → TMT, or a triggered kill-switch).
4. If NOT material: keep existing rating and price targets unchanged (`Thesis Maintained`) and reject noise-driven drift.
5. If material (and `coverageType` is `automated`, or human-approved for `flagship`): update only the approved frontmatter targets/rating.
6. Prepend a new timestamped entry (`date`, `decision`, `note`, `author`) to `auditLog` and update `lastAuditDate` and `status` in `/content/theses/<file>.md`.
