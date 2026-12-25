# Guide for coding agents

NEXA Books public website (Phase 1): marketing pages, fictional product demos and click-to-contact enquiries. No backend. See README.md for commands and where to edit content.

## Rules
- Do not invent features, reviews, client numbers, statistics or compliance claims. Mark unbuilt items "Planned".
- Never state or imply IRD approval, IRD listing or CBMS readiness unless the owner confirms it.
- Keep demo data fictional, labelled "Sample data" and excluding tax. Sample figures live in `src/data/demo.ts`.
- Contact details live only in `src/config/site.ts`. Prices are provisional.
- Keep existing page addresses working.
- The login and signup pages are disabled placeholders. Do not collect passwords here. Connect the real app through `app` in `src/config/site.ts`.
- Light design: hairline borders, little shadow, no hover lifting. Gradients belong only in the hero.
- Fonts: Newsreader for headings, Instrument Sans for text.
- Do not deploy unless the owner asks.

## Before committing
- `npm run build` passes (includes the type check).
- Check 320px, 390px and 1440px widths: no sideways scroll.
- Keyboard: menus, tabs, report drill-downs and the assistant; visible focus.
- Reduced motion still shows all content.
