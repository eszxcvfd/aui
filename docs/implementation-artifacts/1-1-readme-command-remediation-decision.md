# Story 1.1 - README Command Remediation Decision (bd-yab.6.2)

Date: 2026-03-05
Input: `docs/implementation-artifacts/1-1-readme-command-parity-matrix.md`

## Decision
Chosen path: **Scope README to current implementation phase** instead of adding placeholder scripts.

## Rationale
- Current repository is still scaffold-level (minimal Next.js app, no worker runtime/test harness wired yet).
- Adding placeholder scripts for unavailable capabilities would create false confidence and maintenance debt.
- README should distinguish clearly between:
  - commands runnable now
  - commands planned for later stories/epics

## Consequences
- README sections for worker/test/deploy commands must be rewritten with explicit status markers.
- Only currently runnable commands remain as direct instructions.
- Planned commands are retained as roadmap notes, not actionable setup steps.

## Next Action
Proceed to `bd-yab.6.3` to apply README edits and verify command clarity.
