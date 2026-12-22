// Guides that have a real cover image in public/images/learn/<slug>.png (others use the drawn fallback).
export const coverSlugs = new Set([
  "ebay-fees-explained",
  "how-to-find-ebay-sold-items",
  "how-to-price-items-on-ebay",
  "can-you-dropship-on-ebay",
  "are-ebay-promoted-listings-worth-it",
  "ebay-free-shipping-or-buyer-pays",
  "how-to-handle-ebay-best-offers",
  "what-is-a-good-ebay-sell-through-rate",
]);

export const coverPath = (slug: string) => `/images/learn/${slug}.png`;
