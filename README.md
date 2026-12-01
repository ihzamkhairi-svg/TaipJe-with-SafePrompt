# TaipJe-with-SafePrompt

TaipJe — a typing tutor with SafePrompt.

## Elephant-Goldfish Model (EGM) skills

This repo ships an ILMUcode port of Google's
[elephant-goldfish-model](https://github.com/google/elephant-goldfish-model)
(Apache-2.0) — a spec-driven development workflow where an **Elephant**
(high-context drafter) writes designs and a **Goldfish** (fresh subagent with no
conversation history) reviews them adversarially, with the human resolving
trade-offs.

Skills live in `.agents/skills/` and shared resources (reviewer personas and
document standards) in `.agents/egm/`.

| Command | Purpose |
| --- | --- |
| `/egm-brainstorm` | Turn a half-baked idea into a structured concepts brief |
| `/egm-draft` | Turn the brief into a design doc, section by section |
| `/egm-review` | Five-stage Goldfish review of a design doc |
| `/egm-resolve` | Triage review findings and apply approved fixes |
| `/egm-lite` | Lightweight 5-step protocol for small tasks, fixes, refactors |
| `/egm-review-loop` | Iterative review rounds until convergence |
| `/egm-bootstrap` | Generate README contracts (Interface/Invariants/Side Effects) |
| `/egm-drift-report` | Detect design-doc vs. code drift |

Typical flow: `/egm-brainstorm` → `/egm-draft` → `/egm-review` → resolve
findings → implement.
