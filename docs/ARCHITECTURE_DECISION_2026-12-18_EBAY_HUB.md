# Architecture decision: the public site becomes the "everything eBay" hub

Date: 2026-12-18. Decided by the owner (Muhammad Mumtaz). Recorded here because
`AGENTS.md` asks for an explicit architecture decision before the public site and
the app change responsibilities.

## Decision

`ecommpilot.net` changes from a Winning Products catalogue to a traffic-first hub
for eBay sellers: calculators and tools first, then guides (Seller Academy), then a
supplier and warehouse directory, with a country switch for the US, UK, AU and DE.

The full plan, keyword research and licence verdict are in the "eCommPilot traffic
site plan" doc (Claude Docs) and the "eBay keyword tracker" sheet.

## What changes now (phase 1)

- Member login, pricing and get-started pages are removed from the public site.
  `/pricing` and `/get-started` redirect (307) to `/free-tools`, so they can return.
- The fee tool moves from `/free-tools/ebay-fee-estimator` to
  `/free-tools/ebay-fee-calculator` (301), matching the search term people use.
- Footer states the site is not affiliated with eBay and may use affiliate links.

## What does not change

- `app.ecommpilot.net` stays as it is. Its dashboard code is kept for supplier
  listings later. The public site still must not expose private tables or secrets.
- Privacy, Terms and Data Deletion pages and their URLs are unchanged.
- Winning Products pages stay live. They keep the evidence lock: no estimated or
  demo values. A later change will decide what sold-based data is shown publicly
  (derived data only, after the data providers confirm in writing).

## Open items (not in phase 1)

- Newsletter box: needs a provider and a storage decision.
- Analytics: needs a measurement ID.
- Supplier directory, country switch, new menu and homepage are later phases.

## Phase 2 (homepage and menu)

- Homepage headline is now "Everything an eBay seller needs, in one place."
- A "What do you want to do?" block links only to pages that already exist. No dead links and no unfinished routes in the sitemap.
- Header menu order: Free Tools, Find Products, Start Here, Seller Academy.
- Site title and description describe the hub, not only dropshipping.
- Country switch, supplier directory and new calculators come in later phases.
