# Handoff: Academy and page design (18 Dec 2026)

Branch: `claude/phase3-academy-design` (work in progress, NOT merged). Phases 1 and 2 are live on `main`.
Read `DESIGN.md` first. It holds the owner's design rules and the 500-words-more content rule.

## Owner feedback (18 Dec 2026)
- Pages had too many scattered boxes with only text. Hard to understand. Make everything look good.
- Every calculator or guide page must have content at least 500 words longer than the pages ranking now.
- Academy home and article pages are different designs. Article pages have a left sidebar and a right sidebar, with the article in the centre.
- Correction (23:28): do NOT copy the TecHippo look. Every niche has its own design. Make it clear, eBay-seller specific, and ready for ads on tool and blog pages later. See "Own identity" and "Ad-friendly rules" in `DESIGN.md`.

## Done on this branch
- `DESIGN.md` (rules), `docs/content-benchmarks/` (empty folder for competitor word counts).
- `src/components/learn/cover-art.tsx`: SVG cover pictures per topic.
- `src/config/academy.ts`: topic list and labels.
- `src/content/academy/index.ts`: local guide list (empty). `src/lib/api/seller-academy.ts` now merges local guides with API guides.
- Topic type widened to `AcademyTopic` (adds "Start selling", "Fees", "Fix a problem").

## Still to do (in this order)
1. **Academy home `/learn`** (`src/app/learn/page.tsx`): own eBay-seller design (not a TecHippo copy): hero with a GET search form (`?q=`), topic chips (`?topic=`), featured guide, guide cards with `CoverArt`, a "learning path" band that links only to live pages, a tools strip, and a friendly empty state while there are no guides. Server-rendered, no client JS needed.
2. **Article page `/learn/[slug]`** (`src/app/learn/[slug]/page.tsx`): three columns. Left sticky "In this guide" (reuse `ArticleToc`, drop the all-caps kicker). Centre: plain prose, a "Short answer" block first, flat headings without number boxes. Right: tools for this guide, related guides with small cover art, one navy "Check your numbers" button to `/free-tools/ebay-fee-calculator`. Below 1100px the right column goes under the text. Below 900px the left list becomes the existing "Chapters" button. Write new `ac-*` CSS in `globals.css` instead of fighting the old `guide-*` rules.
2b. **`AdSlot` component** (`src/components/ads/ad-slot.tsx`): renders nothing until an env flag turns ads on. Fixed heights. Slots: right column (300x250 and sticky 300x600), after paragraph 3, under the calculator result, before the footer. Rules are in `DESIGN.md`.
3. **Tool pages**: same three-column layout under the calculator (`src/components/tools/tool-guide.tsx`).
4. **Homepage**: fewer boxes. Keep the hero. Replace the six equal cards with one large "calculate your fees" panel plus a short list of guides and tools with pictures.
5. **Fee calculator content**: find the top 5 Google results for "ebay fee calculator" (US) with SEMrush or by searching, count each page's main-body words, save counts in `docs/content-benchmarks/ebay-fee-calculator.md`, then write ours at least 500 words longer. Use only facts from the official eBay fee pages (US, UK, AU), with the date checked. No invented numbers.
6. **First real guides** in `src/content/academy/` (status "published", real date): for example "eBay fees explained" and "How to find eBay sold items".
7. Run `npm test`, `npm run lint`, `npm run build`. Take desktop (1280px) and mobile (390px) screenshots with Playwright (`PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers`). Open a PR, merge, wait for the Hostinger deploy, and check the live pages.

## Rules to keep
- `AGENTS.md`: no fake data, no unfinished routes in the sitemap, Privacy, Terms and Data Deletion stay intact, staging stays noindex.
- Plain, short sentences in replies to the owner. English only.
- Git push from the cloud works with `git -c push.negotiate=true push -u origin BRANCH`. Use `gh api` REST calls for PRs (GraphQL is blocked). The owner has allowed merging PRs after checks pass.
