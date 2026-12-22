import type { GrowthGuide } from "@/content/growth-guides";

export const dropshipEbay: GrowthGuide = {
  slug: "can-you-dropship-on-ebay", title: "Can You Dropship on eBay? What the Rules Allow",
  description: "eBay allows dropshipping only from a wholesale supplier or of items you own. Here is what that means, what is not allowed and how to check profit.",
  primaryKeyword: "dropshipping on ebay", region: "US, UK and Australia", status: "published", datePublished: "2027-01-01T06:00:00Z", dateModified: "2026-12-22",
  topic: "Suppliers", readingMinutes: 7,
  lead: "Yes, but only in a way eBay allows. eBay's policy permits dropshipping from a wholesale supplier, or of items you own. It does not allow buying from another retailer and having them send it to your buyer.",
  introSummary: "eBay allows dropshipping only when you source from a wholesale supplier, or sell items you own. Buying from a retail marketplace after a sale and shipping directly to your buyer is the practice eBay does not allow. Always check eBay's current dropshipping policy, then work out profit with fees included.",
  processFlowTitle: "Dropshipping the allowed way",
  processFlow: ["Read policy", "Choose supplier", "Check stock", "Price with fees", "List honestly", "Handle returns"],
  sections: [
    { heading: "1. What eBay's policy says", paragraphs: [
      "eBay's dropshipping page says sellers may dropship only from a wholesale supplier, or of items they own. Read the policy yourself on eBay's help page, because eBay can update it.",
      "In plain words, you must have a real supply arrangement. The supplier should be a wholesaler or manufacturer, and you remain the seller responsible to the buyer.",
    ] },
    { heading: "2. What is not allowed", paragraphs: [
      "The practice eBay objects to is buying an item from a retail site after your buyer pays, and having that retailer ship it to your buyer. Listing items you do not have a proper supply for also puts you at risk.",
      "The risks are real: listing removal, account limits, and unhappy buyers when delivery is slow or the package carries another seller's branding.",
    ] },
    { heading: "3. What good suppliers look like", paragraphs: [
      "Check who you are really buying from. Look for a business with clear contact details, stock information, shipping times and a returns process. Test with a small order before you list at scale.",
    ], bullets: ["Clear stock levels and update times.", "Stated dispatch and delivery times to your buyer's country.", "Plain packaging with no other seller's marketing.", "A returns process you can explain to a buyer."] },
    { heading: "4. Work out profit before you list", paragraphs: [
      "Dropshipping margins can be thin. Landed cost includes the supplier's price and their shipping. On eBay.com the fee is 13.6% of the total plus $0.40 per order.",
      "Example: a $40 sale with a $22 landed cost leaves $12.16 after $5.84 in fees, a 30.4% margin. At $30 the profit falls to $3.52. Always run the numbers.",
    ], widget: "fee-check" },
    { heading: "5. Look after the buyer", paragraphs: [
      "Set honest delivery times. If the supplier takes ten days, say ten days. Keep stock information current and pause listings when stock is uncertain. Plan how returns will work before the first sale, including who pays return shipping.",
    ] },
  ],
  tools: [{ label: "Profit calculator", href: "/free-tools/profit-margin-calculator" }, { label: "Fee calculator", href: "/free-tools/ebay-fee-calculator" }, { label: "Break-even calculator", href: "/free-tools/ebay-break-even-calculator" }],
  sources: [{ label: "eBay help: dropshipping policy", url: "https://www.ebay.com/help/selling/posting-items/setting-postage-options/drop-shipping?id=4176", checkedAt: "2026-12-22" }],
  screenshotRequirements: [],
};
