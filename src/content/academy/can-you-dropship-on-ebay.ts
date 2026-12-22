import type { GrowthGuide } from "@/content/growth-guides";

export const dropshipEbay: GrowthGuide = {
  slug: "can-you-dropship-on-ebay", title: "Can You Dropship on eBay? What the Rules Allow",
  description: "eBay allows dropshipping only from a wholesale supplier or of items you own. Here is what that means, what is not allowed, how to check a supplier and how to work out profit.",
  primaryKeyword: "dropshipping on ebay", region: "US, UK and Australia", status: "published", datePublished: "2027-01-01T06:00:00Z", dateModified: "2026-12-22",
  topic: "Suppliers", readingMinutes: 12,
  lead: "Yes, but only in a way eBay allows. eBay's policy permits dropshipping from a wholesale supplier, or of items you own. It does not allow buying from another retailer and having them send it to your buyer.",
  introSummary: "eBay allows dropshipping only when you source from a wholesale supplier, or sell items you own. Buying from a retail marketplace after a sale and shipping directly to your buyer is the practice eBay does not allow. Always check eBay's current dropshipping policy, then work out profit with fees included.",
  processFlowTitle: "Dropshipping the allowed way",
  processFlow: ["Read policy", "Choose supplier", "Check stock", "Price with fees", "List honestly", "Handle returns"],
  sections: [
    { heading: "1. What eBay's policy says", paragraphs: [
      "eBay's dropshipping page says sellers may dropship only from a wholesale supplier, or of items they own. Read the policy yourself on eBay's help page, because eBay can update it.",
      "In plain words, you must have a real supply arrangement. The supplier should be a wholesaler or manufacturer, and you remain the seller responsible to the buyer. If something goes wrong, the buyer holds you accountable, not your supplier.",
    ] },
    { heading: "2. What is not allowed", paragraphs: [
      "The practice eBay objects to is buying an item from a retail site after your buyer pays, and having that retailer ship it to your buyer. Listing items you do not have a proper supply for also puts you at risk.",
      "The risks are real: listing removal, account limits, and unhappy buyers when delivery is slow or the package carries another seller's branding or invoice.",
      "If you are unsure whether a supplier counts as wholesale, ask them. A real wholesaler will talk about minimum orders, trade pricing, stock and a business account. A retail shop will not.",
    ] },
    { heading: "3. What good suppliers look like", paragraphs: [
      "Check who you are really buying from. Look for a business with clear contact details, stock information, shipping times and a returns process. Test with a small order before you list at scale.",
      "Order a sample yourself. Look at the packaging, the quality, the time it took and what paperwork came with it. If you would be unhappy to receive it, your buyer will be too.",
    ], bullets: ["Clear stock levels and update times.", "Stated dispatch and delivery times to your buyer's country.", "Plain packaging with no other seller's marketing.", "A returns process you can explain to a buyer.", "A way to reach a real person when something goes wrong."] },
    { heading: "4. Work out profit before you list", paragraphs: [
      "Dropshipping margins can be thin. Landed cost includes the supplier's price and their shipping. On eBay.com the fee is 13.6% of the total plus $0.40 per order.",
      "Example: a $40 sale with a $22 landed cost leaves $12.16 after $5.84 in fees, a 30.4% margin. At $30 the profit falls to $3.52. Always run the numbers, and run them again when the supplier changes the price.",
      "Use the calculator below to test your own product.",
    ], widget: "fee-check", table: { caption: "Dropshipping example: landed cost $22 (eBay.com US, no buyer shipping)", headers: ["Selling price", "eBay fees", "Net profit", "Margin"], rows: [["$40.00", "$5.84", "$12.16", "30.4%"], ["$35.00", "$5.16", "$7.84", "22.4%"], ["$30.00", "$4.48", "$3.52", "11.7%"], ["$26.00", "$3.94", "$0.06", "0.2%"]] } },
    { heading: "5. Stock and price changes", paragraphs: [
      "The biggest operational risk in dropshipping is that your supplier runs out of stock or raises the price after you list. Both hurt you. A sale you cannot fulfil leads to a cancellation, and cancellations can damage your seller level.",
      "Keep a simple routine. Check stock for your best sellers on a regular schedule. Pause a listing when stock is uncertain. Record the supplier price on the day you list, and re-run break-even when it changes.",
    ] },
    { heading: "6. List honestly", paragraphs: [
      "Describe the item as it really is. Use your own words and photos you have permission to use. State realistic delivery times. If the supplier takes ten days, say ten days.",
      "Misleading titles, wrong photos or promises you cannot keep lead to returns, bad feedback and, eventually, restrictions on your account. Honest listings convert slower at first but last longer.",
    ] },
    { heading: "7. Plan for returns", paragraphs: [
      "Decide how returns will work before the first sale. Who pays return shipping? Where does the item go? Will the supplier refund you? Write down the answers and match your return policy to them.",
      "Add a small cost for returns to your margin. If one order in twenty comes back and costs you delivery both ways, that cost belongs in the price.",
    ] },
    { heading: "8. Alternatives that carry less risk", paragraphs: [
      "If dropshipping feels too uncertain, you can reduce the risk without leaving eBay. Buy small quantities of your best sellers from a wholesaler and hold them yourself. You then control quality and delivery, and you sell items you own.",
      "This costs money up front, but it gives you faster delivery, simpler returns and a better buyer experience.",
    ] },
    { heading: "9. A pre-launch checklist", paragraphs: [
      "Before you publish a dropshipped listing, go through this list.",
    ], bullets: ["I have read eBay's current dropshipping policy.", "My supplier is a wholesaler, or I own the item.", "I have tested the product myself.", "My break-even price is below the sold price range.", "My delivery time is honest.", "I know how returns will work.", "I have a plan to check stock."] },
    { heading: "10. Frequently asked questions", paragraphs: [
      "Is dropshipping allowed on eBay? Yes, from a wholesale supplier or of items you own, according to eBay's policy.",
      "Can I buy from another retail site and ship to my buyer? That is the practice eBay does not allow.",
      "How much profit should I expect? It depends on cost, fees and returns. Use the profit calculator before you list.",
      "What happens if my supplier runs out of stock? You may have to cancel, which can hurt your seller level. Check stock regularly and pause listings when unsure.",
    ] },
  ],
  tools: [{ label: "Profit calculator", href: "/free-tools/profit-margin-calculator" }, { label: "Fee calculator", href: "/free-tools/ebay-fee-calculator" }, { label: "Break-even calculator", href: "/free-tools/ebay-break-even-calculator" }],
  sources: [{ label: "eBay help: dropshipping policy", url: "https://www.ebay.com/help/selling/posting-items/setting-postage-options/drop-shipping?id=4176", checkedAt: "2026-12-22" }],
  screenshotRequirements: [],
};
