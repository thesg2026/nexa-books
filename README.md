# NEXA Books public website

React, TypeScript and Vite. Install Node 22 or newer, run `npm ci`, then `npm run dev`, `npm run build`, or `npm run build:preview` (single HTML file).

Pages: / /features /industries /product-preview /pricing /resources /faqs /why-nexa-books /about /contact

## Edit here
- Contact details, routes, navigation: `src/config/site.ts`
- Sample figures: `src/data/demo.ts`
- Chatbot answers: `src/data/bot.ts` and `src/data/faqs.ts` (scripted; nothing is stored or sent)
- Plans: `src/pages/Pricing.tsx`

## Hosting notes
- The host must serve `index.html` for every path, or deep links will return 404.
- Pages render in the browser. For search engines, pre-render them or port to a server-rendered framework.
- WhatsApp and social buttons use generic icons. Add official brand assets if you want them.

## Confirm before release
Feature availability; planned safeguards; IRD software listing and CBMS status; final prices, taxes and limits; the comparison table and "What happens next" wording; who monitors WhatsApp; all social links; final logo.
