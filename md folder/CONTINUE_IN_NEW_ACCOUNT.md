# Continue in another Claude account

1. Keep the **entire current project folder** (source code + `assets/` + the handoff markdown files). If Claude's workspace cannot be transferred directly, zip the project folder but exclude heavy generated folders such as `node_modules/` and `dist/`.
2. Upload that current project ZIP together with the original `ACE_Claude_Portfolio_Handoff.zip` if the original assets are not already inside the current project ZIP.
3. Upload or paste `HANDOFF_STATE.md` (not just the original brief).
4. Open `MASTER_PROMPT.md`, then paste **only the next prompt named in `HANDOFF_STATE.md`** from the `prompts/` folder.
5. Tell Claude to continue the existing codebase and not redo completed phases.

Do not paste all five phase prompts at once. Each prompt is deliberately scoped so a session can complete one manageable slice. If a phase is still too large for the remaining context, ask Claude to split that phase into smaller substeps, finish one substep, update `HANDOFF_STATE.md`, and stop cleanly.
