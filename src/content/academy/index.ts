import type { GrowthGuide } from "@/content/growth-guides";
import { ebayFeesExplained } from "./ebay-fees-explained";
import { findSoldItems } from "./how-to-find-ebay-sold-items";
import { priceItems } from "./how-to-price-items-on-ebay";
import { dropshipEbay } from "./can-you-dropship-on-ebay";
import { promotedWorthIt } from "./are-ebay-promoted-listings-worth-it";
import { freeShipping } from "./ebay-free-shipping-or-buyer-pays";
import { handleBestOffers } from "./how-to-handle-ebay-best-offers";
import { goodSellThrough } from "./what-is-a-good-ebay-sell-through-rate";





import { guide as g0 } from "./aliexpress-to-ebay-shipping-trap";
import { guide as g1 } from "./best-ebay-dropshipping-software";
import { guide as g2 } from "./best-ebay-research-tools";
import { guide as g3 } from "./common-ebay-seller-problems";
import { guide as g4 } from "./compare-autods";
import { guide as g5 } from "./compare-terapeak";
import { guide as g6 } from "./compare-zik-analytics";
import { guide as g7 } from "./ebay-account-suspended";
import { guide as g8 } from "./ebay-and-paypal-fees";
import { guide as g9 } from "./ebay-business-account";
import { guide as g10 } from "./ebay-dropshipping-australia";
import { guide as g11 } from "./ebay-dropshipping-guide";
import { guide as g12 } from "./ebay-dropshipping-profit-margins";
import { guide as g13 } from "./ebay-fees-australia";
import { guide as g14 } from "./ebay-fees-canada";
import { guide as g15 } from "./ebay-fees-uk";
import { guide as g16 } from "./ebay-final-value-fees-by-category";
import { guide as g17 } from "./ebay-international-shipping";
import { guide as g18 } from "./ebay-payouts";
import { guide as g19 } from "./ebay-reverse-fee-calculator-guide";
import { guide as g20 } from "./ebay-sales-tax";
import { guide as g21 } from "./ebay-seller-hub-explained";
import { guide as g22 } from "./ebay-seller-protection";
import { guide as g23 } from "./ebay-selling-limits";
import { guide as g24 } from "./ebay-shipping-costs-explained";
import { guide as g25 } from "./ebay-shipping-labels";
import { guide as g26 } from "./ebay-store-subscription-uk";
import { guide as g27 } from "./ebay-store-subscription";
import { guide as g28 } from "./ebay-top-rated-seller";
import { guide as g29 } from "./ebay-vat-uk";
import { guide as g30 } from "./ebay-vero";
import { guide as g31 } from "./how-to-check-a-product-really-sells-on-ebay";
import { guide as g32 } from "./how-to-price-for-real-ebay-profit";
import { guide as g33 } from "./how-to-research-what-to-sell-on-ebay";
import { guide as g34 } from "./how-to-sell-on-ebay-australia";
import { guide as g35 } from "./how-to-sell-on-ebay-canada";
import { guide as g36 } from "./how-to-sell-on-ebay-uk";
import { guide as g37 } from "./how-to-sell-on-ebay";
import { guide as g38 } from "./how-to-use-terapeak-free";
import { guide as g39 } from "./how-to-write-an-ebay-title";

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
  g0, g1, g2, g3, g4, g5, g6, g7, g8, g9, g10, g11, g12, g13, g14, g15, g16, g17, g18, g19, g20, g21, g22, g23, g24, g25, g26, g27, g28, g29, g30, g31, g32, g33, g34, g35, g36, g37, g38, g39,
];
