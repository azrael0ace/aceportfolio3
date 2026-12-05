# HANDOFF STATE — ACE PORTFOLIO

## LATEST REVISION 2
- Hero Clove enlarged (`.agent__clove` height 145%, right -50%, opacity .55, bottom-fade mask moved lower) so her body shows to the right of the profile photo. Mobile values set in the ≤900px / ≤480px rules.
- MVP poster column widened 340px -> 400px. The poster image itself was never cropped; an earlier preview screenshot only had the sticky nav covering it.

## REVISION 1 (owner feedback after Phase 5)
- MVP: reverted from the agent-card to the owner's full original poster (`public/assets/esports/crossblazers-cup-mvp.jpg`, resized from the new 1638×2048 upload). The agent-card CSS/markup and `ace-cutout.webp` were removed.
- Role text is now **"Controller"** (was "Main Controller") in facts.js, About.jsx, PORTFOLIO_FACTS.md.
- DACS Season 63 card now uses the owner's team photo, cropped to a 21:9 cinematic band (`public/assets/esports/dacs-team.jpg`, 1600×686; 16:9 on phones), caption "With my teammates". Old jersey photo removed.
- Hero: profile photo raised (`.agent__frame` bottom 9%), Clove moved left/behind the photo (`.agent__clove` right -36%), name is `Ezekiel “Ace”` on one line (nowrap, sized with container query `11cqw`) and `Jhon Napalit` on the next. Eyeball the H1 once with the real Chakra Petch font (wider than the offline fallback); lower `11cqw` if it ever clips.
- Re-tested: no overflow 320–1440px, no console errors, all images load with alt text.

## ⚠ PENDING OWNER REQUESTS
1. ~~Replace the Crossblazers Cup MVP poster~~ **DONE (latest session)** as a Valorant agent-select style card instead of a flat poster. The supplied JPG had a checkerboard baked into the pixels, so Ace was cut out of it (`public/assets/esports/ace-cutout.webp`, transparent, cropped at the forearms) and all poster text is now real HTML (`.mvp-card` in `layout.css`, markup in `Esports.jsx`, data in `mvpCard` in `facts.js`). Clove behind him reuses `clove.webp`. The old `crossblazers-cup-mvp.jpg` is no longer used. Stats (125/76/33 K/D/A, 44.48% HS) are exactly as printed on the owner's poster; owner should confirm they are okay to publish. If the owner has the real transparent PNG, re-cut for sharper hair/edges (cutout is ~491px wide, fine at card size, soft on 3x screens).
2. ~~Run `prompts/05-final-check.md`~~ **DONE (latest session).** Checked with esbuild + headless Chromium: no console/page errors; no horizontal overflow at 320/390/768/1024/1440px (fixed a 5px overflow at 320px caused by the project grid, `.project` now `minmax(0,1fr)` on mobile); every image has alt text and loads; all in-page anchors resolve; external links match PORTFOLIO_FACTS.md; lightbox opens, Next works, Esc closes; reduced motion shows all content; Crossblazers = Champions + Overall MVP, DACS = Champions only; resume is a "coming soon" placeholder; no employee-directory imagery.
3. **ONLY REMAINING:** run `npm install && npm run build` on a machine with internet to confirm the real Vite build (no network here), and eyeball the Google Fonts once in a real browser. **All 5 phases are complete.**

## DONE in the "Blackout" theme revision (latest session)
- Owner supplied the Sentinels "Blackout", VCT Pacific, VCT "Born to Burn", Clove art and Survivor Showdown references and asked for the theme to move into them, keeping prominent red and a professional esports feel.
- Palette (tokens.css): near-black `#0A0A0B` base (was navy), hot red `#FF1F2E`, deep red `#A80F1B`, solid band red `#CF0F1C` (carries white text), sand gold `#C9B074` as the single quiet secondary (Born to Burn). Neutral greys, no navy anywhere.
- Type: Chakra Petch (angular display, italic for the H1 name), IBM Plex Sans (body), IBM Plex Mono (HUD labels). Google Fonts link in index.html updated.
- Hero: VCT Pacific style white crop-mark frame, small mono corner labels, barcode strips (top/bottom), red scanline glow; Sentinels-style `01 // ACE.EXE`, `02 // PORTFOLIO.EXE`, `[RUN]` readout that types in once on load (disabled under reduced motion); red slanted role tag; second name line in a red gradient fill.
- Old items 2 and 3 done: the "CLOVE / SurvivorFEAR" name plate is removed; the photo is now 88% of the card; Clove sits behind/right at 0.4 opacity with a bottom fade. "PLAYER CARD" tag kept as a red label.
- Meta band is now a solid red band with white text. Section headers read `01 // ABOUT.EXE` (decorative, aria-hidden; the h2 carries the name). Cards keep the red top-left bracket and gained a white bottom-right tick. Esports event labels use the sand gold. Footer reads `[END] // Resume coming soon`.
- Tested with esbuild + headless Chromium at 1440 and 390px: no horizontal overflow, no console errors. Fonts could not load offline, so letterforms in the real browser (Chakra Petch is wider than the fallback) should be eyeballed once, especially the H1 and nav at ~900px.

## Current phase
- Phases completed: **1 Foundation, 2 Projects, 3 Esports/interests (REVISED), 4 Contact/responsive/a11y**, plus a **Valorant theme redesign** requested by the owner after Phase 3.
- Next prompt to run: none (all phases done)

## Project status
- Stack: React 19 + Vite 7 (`@vitejs/plugin-react`), plain CSS, no extra libraries.
- Run: `npm install` then `npm run dev`. Build: `npm run build`.
- Last test result: Vite could not be installed in the build workspace (no network). Bundled with esbuild and tested in headless Chromium: no horizontal overflow at 320/390/768/1024/1440px, no JS errors, all in-page anchors resolve, every image has alt text, reduced-motion shows all content, lightbox arrows + Esc work, mobile menu navigates and closes. **Run `npm install && npm run build` locally once to confirm the real Vite build.**
- Fonts: Barlow Condensed + Inter + JetBrains Mono come from a Google Fonts link in `index.html`. In the offline test workspace the display font fell back to Anton, so final letterforms will look slightly lighter/narrower in a browser with internet.

## Owner's design change requests (all applied)
1. Whole theme is Valorant-based with prominent red: navy `#0F1923` base, red `#FF4655` / deep red `#BD3944`, off-white `#ECE8E1`; condensed uppercase display type; cut-corner (chamfered) panels, red corner brackets, red section index tags, diagonal hatch accents, a solid red meta band under the hero. Tokens in `src/styles/tokens.css`.
2. Profile photo is an agent-select style "player card": landscape 4:3 photo in a chamfered red frame, `PLAYER CARD` tag, name plate (Clove · SurvivorFEAR · Main Controller), with the transparent Clove cut-out (`public/assets/esports/clove.webp`, proportions preserved) rising behind it plus a red glow and outlined diamond. Component: `AgentCard` in `src/components/Hero.jsx`; styles `.agent*` in `layout.css`.
3. Interests are tech-first: PC building (photo) and Gaming (Valorant highlighted, Minecraft, God of War, Raft, Scrap Mechanic) are the main cards. Fitness (science-based lifting), boxing, hiking, photography are a small "Away from the screen" row with tiny thumbnails.
4. Satin bouquets reduced to a one-line side note with a 48px thumbnail, explicitly separate from Eternal Rose Satin. No metrics.

## Files (all under `src/` unless noted)
- `main.jsx`, `App.jsx`; `data/facts.js` (all copy/data; source of truth is PORTFOLIO_FACTS.md)
- `hooks/useReveal.js`, `hooks/useActiveSection.js`
- `components/`: Nav, Hero (incl. AgentCard), MetaStrip, SectionHeader, About, Skills, Projects, Lightbox, Esports, Interests, Contact
- `styles/`: tokens.css, base.css, layout.css
- `public/assets/`: profile/, projects/ (3 cropped screenshots), esports/ (MVP poster, jersey, clove.webp), interests/ (pc-building.jpg + 3 thumbs), bouquets/ (1 thumb)
- Full original `assets/` folder is kept at project root as source material (not served).

## Content notes (keep)
- Esports: Crossblazers Cup 2026 = Champions + Overall MVP (poster). DACS Season 63 = Champions only; no DACS poster was supplied, jersey photo is captioned only as an HCDC jersey.
- CrossianCare: team project, Ace = frontend only. Eternal Rose Satin: Java, data stored locally, no framework/DB claims.
- Contact: mailto email, GitHub, Facebook, Instagram, Discord (all from facts file), plus a non-link "Resume — Coming soon" card.
- Not used on purpose: shirtless fitness selfie, sideways Valorant scoreboard screenshot (other players' names), employee-directory imagery, videos, `needs-review` files.
- The hero photo has airsoft/rifle-style items on the wall behind Ace; used as supplied, owner may want a different crop.
- The two Valorant UI screenshots the owner attached (Mastery Rewards, lobby card) were used only as visual direction; no game UI art is embedded except the supplied Clove pose.

## Remaining / for Phase 5
- Confirm real `npm run build` with Vite.
- Review copy once more against PORTFOLIO_FACTS.md; check the three-line contact lead ("a game of Valorant") is okay with the owner.
- Optional: Tab-order pass in a real browser, Lighthouse/contrast check on red-on-navy small mono text, favicon/OG image, return focus to the menu toggle after the mobile menu closes.
- Optional: the Clove watermark also appears faintly in the Esports section; remove if it feels repetitive.

## Constraints to preserve
- No invented facts, stats, URLs or repositories; no inflated experience.
- Landscape profile photo; exact Clove art as supplied.
- No employee-directory imagery or portraits.
