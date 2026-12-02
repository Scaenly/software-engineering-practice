# AI Usage Disclosure — SIS #05

The student used ChatGPT Work / Codex. The exact model version was not displayed.
The student wrote the Russian audit prompt and supplied the reflection. Codex
resolved two bracketed requests in the reflection with the model-display detail
and the external CI example.

| Tool | Used for | Files it touched |
| --- | --- | --- |
| ChatGPT Work / Codex | Baseline copy, agent setup, suggested pattern decision, technical evidence | Baseline import, project README and AGENTS.md |
| ChatGPT Work / Codex | Read-only review of the pasted snapshot and project instructions | None during the review |
| ChatGPT Work / Codex | Local probes, R1 and R2 patches and tests, proposed scoring and release decision, report preparation | Project source and tests, project docs, report, evidence and declaration |

The review checkout had clean Git status before and after the audit.
The project instructions were explicitly included in the review context.

Codex ran the recorded baseline and final commands, classified the evidence
and reviewed both staged diffs. The student later reran the final unit suite
in VS Code. They supplied the terminal screenshot showing eight passing tests.
Codex added that screenshot and updated the verification record. The student
has yet to verify the baseline findings and approve the diffs. The proposed
weaknesses, labels, scores and decisions are attributable to Codex. The pasted
outputs come from real workspace runs.

Only fictional marks were used. Student identity fields stay blank in this
public draft at the student's request.
