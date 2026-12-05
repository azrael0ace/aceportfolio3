# Ace — Claude Portfolio Handoff

This package is designed to keep Claude's token use manageable. Instead of one giant build request, the site is split into five independent phases with a portable checkpoint file.

## Quick start
1. Upload this ZIP to Claude.
2. Open `MASTER_PROMPT.md` and follow its short setup instructions.
3. Run **only** `prompts/01-foundation.md` first.
4. After each phase, make sure Claude updates `HANDOFF_STATE.md`.
5. Continue with one phase prompt at a time. Do not paste all prompts together.

## New design direction
Minimal dark developer portfolio with a restrained Valorant-esports identity: graphite surfaces, clear typography, generous whitespace, fine borders, and a controlled red accent. Use the Rhian Tejedor screenshot for broad inspiration around hierarchy and personal-story presentation, not as a template. The earlier Persona-heavy screenshot is an anti-reference. Keep Ace's profile photo landscape (the supplied photo is 4:3) and use the exact Clove PNG as a subtle faded background watermark.

## Important files
- `MASTER_PROMPT.md` — global rules and design direction.
- `PORTFOLIO_FACTS.md` — compact factual source of truth.
- `ASSET_MANIFEST.md` — asset names and suggested use; verify before publishing.
- `prompts/01-foundation.md` through `05-final-check.md` — one phase at a time.
- `HANDOFF_STATE_TEMPLATE.md` — copy to `HANDOFF_STATE.md` and update after each phase.
- `CONTINUE_IN_NEW_ACCOUNT.md` — how to transfer work to another Claude account.
- `source/visual-references/` — both visual examples supplied in chat.
- `source/portfolio_project_handoff.pdf` — original brief.
- `source/persona5_reference_video.mp4` — original reference video, retained for context only; the new still references and master prompt supersede it. Do not analyze frame-by-frame.
- `assets/` — curated personal photos, project screenshots, exact Clove PNG, and review-only media.

## Corrections to preserve
- Junior Developer; second-year BSIT student at Holy Cross of Davao College.
- CrossianCare contribution was frontend only.
- Crossblazers Cup 2026: champions + overall MVP. DACS Season 63: champions, not MVP.
- Eternal Rose Satin is the Java inventory system; satin bouquet photos are a separate creative activity.
- Employee-directory screenshot/employee portraits are excluded.
- Resume not supplied; placeholder only.

## Run the site
The expected default is React + Vite. Once scaffolded, use the run/build commands recorded in `HANDOFF_STATE.md` (typically `npm install`, `npm run dev`, and `npm run build`).
