import type { GrowthGuide } from "@/content/growth-guides";
import { ebayFeesExplained } from "./ebay-fees-explained";
import { findSoldItems } from "./how-to-find-ebay-sold-items";
import { priceItems } from "./how-to-price-items-on-ebay";
import { dropshipEbay } from "./can-you-dropship-on-ebay";
import { promotedWorthIt } from "./are-ebay-promoted-listings-worth-it";
import { freeShipping } from "./ebay-free-shipping-or-buyer-pays";
import { handleBestOffers } from "./how-to-handle-ebay-best-offers";
import { goodSellThrough } from "./what-is-a-good-ebay-sell-through-rate";

import { guide as g0 } from "./ebay-account-suspended";
import { guide as g1 } from "./ebay-business-account";
import { guide as g2 } from "./ebay-international-shipping";
import { guide as g3 } from "./ebay-payouts";
import { guide as g4 } from "./ebay-sales-tax";
import { guide as g5 } from "./ebay-seller-hub-explained";
import { guide as g6 } from "./ebay-seller-protection";
import { guide as g7 } from "./ebay-selling-limits";
import { guide as g8 } from "./ebay-shipping-costs-explained";
import { guide as g9 } from "./ebay-shipping-labels";
import { guide as g10 } from "./ebay-store-subscription";
import { guide as g11 } from "./ebay-top-rated-seller";
import { guide as g12 } from "./ebay-vero";
import { guide as g13 } from "./how-to-check-a-product-really-sells-on-ebay";
import { guide as g14 } from "./how-to-price-for-real-ebay-profit";
import { guide as g15 } from "./how-to-research-what-to-sell-on-ebay";
import { guide as g16 } from "./how-to-use-terapeak-free";
import { guide as g17 } from "./how-to-write-an-ebay-title";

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
  g0, g1, g2, g3, g4, g5, g6, g7, g8, g9, g10, g11, g12, g13, g14, g15, g16, g17,
];
