# Paste this into the new (Pro) Claude account after uploading the ZIP

I'm continuing my portfolio project from another Claude account. Unzip the attached project and continue the EXISTING codebase (React + Vite, do not rebuild anything).

1. Read `MASTER_PROMPT.md`, `PORTFOLIO_FACTS.md` and `HANDOFF_STATE.md` only (do not inspect every asset).
2. Do the items listed under "PENDING OWNER REQUESTS" in `HANDOFF_STATE.md`, in order. The new MVP poster is in `source/pending-requests/`; style references are in `source/visual-references/theme-references/`.
3. Run `npm install && npm run build` to confirm the real Vite build works (the previous workspace had no network, so it was only tested with esbuild).
4. Then run `prompts/05-final-check.md`.
5. Update `HANDOFF_STATE.md` when done, and give me a ZIP (no node_modules/dist) after each step.

Rules: follow `PORTFOLIO_FACTS.md`, don't invent facts, no employee-directory imagery, keep the red/black Blackout theme (see HANDOFF_STATE.md).
