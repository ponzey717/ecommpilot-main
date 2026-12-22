import type { GrowthGuide } from "@/content/growth-guides";
import { ebayFeesExplained } from "./ebay-fees-explained";
import { findSoldItems } from "./how-to-find-ebay-sold-items";
import { priceItems } from "./how-to-price-items-on-ebay";
import { dropshipEbay } from "./can-you-dropship-on-ebay";
import { promotedWorthIt } from "./are-ebay-promoted-listings-worth-it";
import { freeShipping } from "./ebay-free-shipping-or-buyer-pays";
import { handleBestOffers } from "./how-to-handle-ebay-best-offers";
import { goodSellThrough } from "./what-is-a-good-ebay-sell-through-rate";

// Guides written for the public Academy. A guide goes live automatically once its datePublished passes.
// Schedule: about one every three days. Facts must cite an official source with a checked date.
import { feesExtra } from "./extras/ebay-fees-explained";
import { soldExtra } from "./extras/how-to-find-ebay-sold-items";
import { priceExtra } from "./extras/how-to-price-items-on-ebay";
import { dropExtra } from "./extras/can-you-dropship-on-ebay";
import { promoExtra } from "./extras/are-ebay-promoted-listings-worth-it";
import { shipExtra } from "./extras/ebay-free-shipping-or-buyer-pays";
import { offerExtra } from "./extras/how-to-handle-ebay-best-offers";
import { strExtra } from "./extras/what-is-a-good-ebay-sell-through-rate";

// Adds extra sections before the final FAQ section.
const withExtra = (guide: GrowthGuide, extra: GrowthGuide["sections"]): GrowthGuide => ({ ...guide, sections: [...guide.sections.slice(0, -1), ...extra, ...guide.sections.slice(-1)] });

export const academyGuides: GrowthGuide[] = [
  withExtra(ebayFeesExplained, feesExtra), withExtra(findSoldItems, soldExtra), withExtra(priceItems, priceExtra), withExtra(dropshipEbay, dropExtra),
  withExtra(promotedWorthIt, promoExtra), withExtra(freeShipping, shipExtra), withExtra(handleBestOffers, offerExtra), withExtra(goodSellThrough, strExtra),
];
