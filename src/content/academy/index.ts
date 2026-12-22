import type { GrowthGuide } from "@/content/growth-guides";
import { ebayFeesExplained } from "./ebay-fees-explained";
import { findSoldItems } from "./how-to-find-ebay-sold-items";
import { priceItems } from "./how-to-price-items-on-ebay";
import { dropshipEbay } from "./can-you-dropship-on-ebay";

// Guides written for the public Academy. A guide goes live automatically once its datePublished passes.
// Schedule: one about every three days. Facts must cite an official source with a checked date.
export const academyGuides: GrowthGuide[] = [ebayFeesExplained, findSoldItems, priceItems, dropshipEbay];
