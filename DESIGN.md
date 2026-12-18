# eCommPilot design rules

Owner feedback, 18 Dec 2026: pages had too many scattered boxes with only text, and were hard to understand. Every new page follows this file.

## Brand (locked, from AGENTS.md)
- Midnight Navy #071A3D, Pilot Blue #146CFF, Electric Cyan #16D9E3, Sky Blue #5CEBFF, Deep Blue #0B3BA7.
- Manrope for headings, Inter for body.
- Dark navy hero and header are approved. Product and data sections stay light.

## Five rules against box clutter
1. One idea per screen. Each section has one heading, one short lead line and one main visual or list. No grids of six equal boxes.
2. A box must hold something the reader acts on (a tool, a result, a warning). Plain text sits on the page, not in a bordered card.
3. Use real visuals: cover art for guides, diagrams for processes, big numbers for facts. A card without a picture or a number is a list row instead.
4. Vary the rhythm: hero, then a wide band, then a list, then a visual. Never repeat the same card grid twice in a row.
5. Every section answers "what do I do here?" in its first line.

## Own identity (owner decision, 18 Dec 2026)
Every niche has its own design. Do not copy TecHippo or any other site. eCommPilot should look like it belongs to eBay sellers. Use their world as the visual language:
- listing-card layouts, price tags, "Sold" and "Free postage" style badges, parcel labels, receipt-style fee breakdowns;
- numbers shown big and clear (fees, profit, margin), because sellers scan for numbers;
- the locked brand palette and fonts, used with more light surfaces and clear contrast.
Only the page structure (hero, left list, centre text, right column) is shared by many sites. Colours, shapes, pictures and wording must be ours.

## Ad-friendly rules (for later AdSense or direct ads)
Ads are not live yet. Build the places now so nothing breaks later.
- One `AdSlot` component. It renders nothing until ads are switched on with an environment flag, so there are no empty boxes today.
- Slots with fixed heights, so the page never jumps when an ad loads: right column 300x250 and a sticky 300x600; one in-article slot after the third paragraph; one under the calculator result; one before the footer.
- Each slot has the small label "Advertisement" and clear space around it.
- Never put an ad inside the calculator inputs, next to a button, or above the main heading. Never push the answer below an ad.
- Mobile: no more than one ad per screen. Keep the page fast (Core Web Vitals).
- Ad code loads only after the cookie choice allows it.

## The three page types
1. **Academy home** (`/learn`): its own design for eBay sellers, not a copy of any other site. A search box, topic chips, one featured guide, then a library of guide cards with cover art, plus a short learning path.
2. **Article** (`/learn/[slug]`): navy hero with breadcrumb, topic tag, title, summary, author and read time. Below it three columns: left sticky "In this guide" list, centre article text, right sidebar with quick tools, related guides and the next step. The right column drops below the text on tablets. The left list becomes a button on phones.
3. **Tool page** (`/free-tools/[tool]`): short hero, the calculator first, then long-form guidance below it with the same left list and right sidebar as an article.

## Content rule (owner decision)
Each tool page and guide must run at least 500 words longer than the pages that rank now for its main keyword. Before writing:
- Pull the top ranking pages for the keyword in the target market.
- Count their main-body words and list the questions they answer.
- Ours must cover all of those questions, plus at least 500 more words of useful content: worked examples, mistakes, tables, FAQs.
- Never pad. Extra words must add facts, examples or steps. Never invent figures. Fees and rules must cite the official eBay page and the date checked.
- Record the competitor word counts in `docs/content-benchmarks/` next to the page it belongs to.

## Writing
- Short sentences, plain words, active voice. Sentence-case headings.
- Start with the answer, then the detail.
- Evidence lock still applies: missing facts stay missing.
