import type { ToolGuide } from "./types";
import { profitMarginGuide } from "./profit-margin-calculator";
import { titleLengthGuide } from "./title-length-checker";
import { breakEvenGuide } from "./ebay-break-even-calculator";
import { promotedListingsGuide } from "./ebay-promoted-listings-calculator";
import { bestOfferGuide } from "./ebay-best-offer-calculator";
import { shippingProfitGuide } from "./ebay-shipping-profit-calculator";
import { sellThroughGuide } from "./ebay-sell-through-rate-calculator";
import { imageResizerGuide } from "./ebay-image-resizer";
import { htmlCleanerGuide } from "./ebay-html-description-cleaner";
import { dropshipProfitGuide } from "./ebay-dropshipping-profit-calculator";
import { returnCostGuide } from "./ebay-return-cost-calculator";

// Long-form guides shown under each tool. The fee calculator has its own larger component.
export const toolGuides: Record<string, ToolGuide> = {
  "profit-margin-calculator": profitMarginGuide,
  "title-length-checker": titleLengthGuide,
  "ebay-break-even-calculator": breakEvenGuide,
  "ebay-promoted-listings-calculator": promotedListingsGuide,
  "ebay-best-offer-calculator": bestOfferGuide,
  "ebay-shipping-profit-calculator": shippingProfitGuide,
  "ebay-sell-through-rate-calculator": sellThroughGuide,
  "ebay-image-resizer": imageResizerGuide,
  "ebay-html-description-cleaner": htmlCleanerGuide,
  "ebay-dropshipping-profit-calculator": dropshipProfitGuide,
  "ebay-return-cost-calculator": returnCostGuide,
};
