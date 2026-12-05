# ACE PORTFOLIO — MASTER INSTRUCTIONS

You are implementing a real portfolio website for **Ezekiel “Ace” Jhon Napalit**, a second-year BSIT student and Junior Developer. This project is deliberately split into small phases to control token use and make it easy to continue in a different Claude account.

## Start here
1. Read `PORTFOLIO_FACTS.md`, `ASSET_MANIFEST.md`, and `README.md` only. Do **not** inspect every asset or video up front.
2. Look at the two still images in `source/visual-references/`. Use the Rhian Tejedor example only for its clean hierarchy, spacious dark layout, compact profile details, and personal-story card. The earlier Persona-heavy concept is an **anti-reference**: do not reproduce its giant split name, diagonal red slabs, busy HUD, scanlines, or layered poster composition.
3. Start with `prompts/01-foundation.md`. Complete only that phase. Do not try to build every section in one response.
4. Before finishing each phase, update `HANDOFF_STATE.md` using the template. Keep the code runnable and record exactly what changed, tests run, and the next prompt to use.

## New visual direction
Create a **minimalist Valorant-esports-inspired developer portfolio**, not a Persona 5 imitation and not a gaming fan page:
- Near-black / graphite surfaces, off-white text, quiet gray secondary text, and a restrained Valorant-red accent (suggested starting tokens: background `#090A0C`, panel `#111317`, text `#F2F2F3`, muted `#969BA3`, border `#262A30`, accent `#FF4655`). Fine borders, generous spacing, tidy alignment, and a small number of strong visual moments.
- Use a compact top bar with a small ACE monogram/wordmark and simple section links. The hero should be a calm two-column composition: left side has a small role label, a clear name headline, the short intro, and two understated actions; right side has Ace’s **landscape** profile photo. The supplied `primaryprofilepic.jpg` is already landscape (4:3). Keep it horizontal; do not turn it into a vertical ID/passport card. Use a natural 4:3 or wide 16:10 frame with a careful cover crop.
- Beneath the hero, use a thin metadata strip with only grounded facts (for example, second-year BSIT, Holy Cross of Davao College, Java / HTML / CSS). Do not invent age, caffeine, years of experience, project counts, or fake performance stats.
- Use the Rhian example as inspiration for clean hierarchy, an uncluttered profile presentation, compact facts, and a personal-story card, not as a template. Do not copy its hanging ID pass, exact layout, wording, stats, or personal details.
- Place the supplied transparent `Mastery_I_Pose_Clove.png` as a subtle, oversized background watermark behind the hero or esports area, preferably offset toward the photo side so it creates depth without covering the main copy. Preserve the PNG and its proportions; use low opacity (roughly 8–14% as a starting point), a soft mask/fade, and keep all text readable. It must feel like a restrained visual signature, not a full-screen character poster. Reduce or hide it on small screens if it competes with content.
- Use restrained hover/fade motion only. No giant kinetic typography, diagonal red panels, noisy texture, excessive neon, or flashy game HUD.

## Truth and asset rules
- Use only the facts in `PORTFOLIO_FACTS.md`. Do not inflate Ace’s experience or claim backend/auth/database ownership for CrossianCare; Ace contributed to its frontend as a team project.
- Use the supplied local photos/screenshots. Check a candidate image before placing it; the manifest is only a guide. Never use employee-directory imagery or employee portraits. Do not invent live project URLs or repositories.
- Keep Eternal Rose Satin (the Java inventory system) distinct from the occasional satin-bouquet activity.
- Keep Crossblazers Cup 2026 MVP separate from DACS Season 63 champions (not MVP).
- No resume file was supplied; show a quiet “Resume coming soon” placeholder, not a fake download.
- Do not use the Persona reference video as a design target. The updated still reference and this brief supersede it. Avoid spending tokens analyzing videos or every image; inspect only the assets needed for the current phase.

## Implementation approach
Use the existing project if one exists; otherwise use React + Vite and a simple, maintainable CSS/Tailwind setup. Prefer reusable components and CSS over adding libraries without a clear need. Work directly in project files when the environment supports it; do not dump the entire source code into chat. Keep each phase independently testable. Avoid rebuilding completed phases.

## Phases
Run one prompt at a time, in order:
1. `prompts/01-foundation.md` — app shell, design tokens, navigation, hero, about, skills.
2. `prompts/02-projects.md` — project cards and screenshot gallery.
3. `prompts/03-esports-and-interests.md` — esports, Clove backdrop, hobbies, bouquets.
4. `prompts/04-contact-and-responsive.md` — contact, responsive polish, accessibility, motion preferences.
5. `prompts/05-final-check.md` — focused QA, fixes, final handoff.

If the available context/token budget is low, finish the smallest safe unit, update `HANDOFF_STATE.md`, and stop. Never attempt to squeeze all remaining phases into one response. A new Claude account can continue from the current project folder/ZIP plus `HANDOFF_STATE.md` and the next phase prompt.
