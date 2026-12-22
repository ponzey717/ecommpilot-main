import type { GrowthGuide } from "@/content/growth-guides";

// Fee figures: eBay.com official selling fees page, checked 22 December 2026. Examples are plain arithmetic with stated assumptions.
export const guide: GrowthGuide = {
  slug: "how-to-price-for-real-ebay-profit",
  title: "eBay Profit Calculator: Price for Real Profit",
  description: "Use an eBay profit calculator the right way: enter landed cost, real fees and hidden costs, then price for your margin. Worked examples and a price table.",
  primaryKeyword: "ebay profit calculator",
  region: "US (eBay.com), with notes for UK and Australia",
  status: "published",
  datePublished: "2027-01-25T06:00:00Z",
  dateModified: "2026-12-22",
  topic: "Economics",
  readingMinutes: 16,
  lead: "An eBay profit calculator only gives a true answer if you feed it the true costs. Most sellers forget something: the fee on shipping, the cost of returns, the ad rate, or the supplier's delivery charge. This guide shows each number to enter, how to work out a price backwards from the profit you want, and what to check each month.",
  introSummary: "To use an eBay profit calculator, enter your full landed cost (item, supplier shipping and tax), the eBay fees on the whole order total, and any ad or return costs. Net profit is the sale total minus those costs. On eBay.com most categories pay 13.6% plus $0.30 or $0.40 per order. Divide profit by the sale price for your margin.",
  processFlowTitle: "How to find your real profit",
  processFlow: ["Add up landed cost", "Add eBay fees on the order total", "Add ads and returns", "Subtract from the sale total", "Check margin and ROI", "Reprice if it is too low"],
  sections: [
    {
      heading: "1. What an eBay profit calculator does, and what it leaves out",
      paragraphs: [
        "An eBay profit calculator does simple sums. You type in what the buyer pays and what you spend. It gives back the profit. The maths is easy. The hard part is knowing which costs to type in.",
        "Most free calculators cover three things: the item cost, the eBay fee and the shipping cost. That is a good start. But a sale can lose money even when all three look fine. The reason is usually a cost that sits outside the form. Think of ad spend, a refund, a return label, or a fee that applies only to buyers in other countries.",
        "Think of the calculator as a checklist with a total at the bottom. If a line is missing, the total is too high. A profit number that is too high is worse than no number, because you will price too low and keep doing it.",
        "This guide uses eBay.com fees, because they are the ones we verified on eBay's own fees page on 22 December 2026. If you sell on eBay UK or eBay Australia, the steps are the same. The rates are different. Check the rates on your own site before you trust any number below.",
        "You can follow every example with our free tools. The eBay profit calculator, the fee calculator, the break-even calculator and the dropshipping profit calculator are all linked at the end of this guide.",
      ],
    },
    {
      heading: "2. The profit formula in plain words",
      paragraphs: [
        "Profit is what is left after every cost is paid. Here are the four lines we use in all our tools. They are easy to remember.",
        "Landed cost is what the item costs by the time it is in your hands or on its way to the buyer. It is the item price, plus any supplier shipping, plus any purchase tax such as GST or VAT where you pay it.",
        "eBay cost is the selling fee plus any mandatory per-order fee. It does not include optional extras such as ads.",
        "Net profit is the selling price (what the buyer pays you, including shipping you charge) minus landed cost minus eBay cost.",
        "Profit percentage, also called margin, is net profit divided by the selling price, times 100. Return on investment, or ROI, is net profit divided by landed cost, times 100.",
        "The two percentages answer different questions. Margin tells you how much of each sale you keep. ROI tells you how hard your money works. A $10 profit on a $20 sale is a 50% margin. If the item cost you $8, the ROI is 125%. Both are true at once.",
      ],
      table: {
        caption: "The four numbers to calculate for every sale",
        headers: ["Number", "How to work it out", "What it tells you"],
        rows: [
          ["Landed cost", "Item cost + supplier shipping + purchase tax you pay", "What you spend before eBay takes a cut"],
          ["eBay cost", "Final value fee + per-order fee", "What eBay keeps"],
          ["Net profit", "Sale total - landed cost - eBay cost - ads - returns", "What you keep in money"],
          ["Margin and ROI", "Profit / sale total, and profit / landed cost", "How healthy the sale is"],
        ],
      },
    },
    {
      heading: "3. Step one: get your landed cost right",
      paragraphs: [
        "Landed cost is where most profit mistakes start. Write down every cost that happens because of this one sale.",
        "If you dropship, the landed cost is what you pay the supplier for the item, plus what the supplier charges to send it to your buyer, plus any tax you pay on that purchase. If you buy stock and ship it yourself, the cost is the item price plus what you paid to get it to you, plus your packaging and your label.",
        "Packaging is small, but it adds up. A mailer, tape and a label sheet may cost a little on each order. If you sell hundreds of orders, that little cost becomes real money. Divide the cost of a box of mailers by the number of mailers to get a cost per order.",
        "Currency is the next trap. If your supplier prices in another currency, convert the price using the rate you actually paid, not the rate you saw last week. Card fees and exchange margins can add a small amount. Add them to the landed cost.",
        "Do not include your own time as a cost in the calculator. Do count it later when you decide whether the business is worth it. We cover that in the monthly check below.",
      ],
      bullets: [
        "Item price from the supplier or the shop.",
        "Supplier shipping to you or to your buyer.",
        "Purchase tax, GST or VAT that you cannot claim back.",
        "Packaging and the label, if you ship yourself.",
        "Currency and card charges on the purchase.",
      ],
    },
    {
      heading: "4. Step two: work out the eBay fees on the whole order",
      paragraphs: [
        "On eBay.com, eBay's selling fees page says most categories pay a final value fee of 13.6% on the total sale up to $7,500 per item. The part above $7,500 pays 2.35%. There is also a per-order fee of $0.30 on orders of $10.00 or less, and $0.40 on orders over $10.00.",
        "The word total matters. The same page says the total sale amount includes the item price, handling, shipping paid by the buyer, sales tax and other applicable fees. So a $30 item with $5 shipping has a fee base of $35, not $30.",
        "Some categories have different rates. The same official page lists, for example, 15.3% for Books & Magazines, Movies & TV and Music (not vinyl records), 13.25% for trading cards and comic books, and 15% for most Jewelry & Watches up to $5,000. Athletic shoes at $150 or more have their own rule. If you sell in one of these categories, read your row on the fees page before you fill in a calculator.",
        "There are also fees that depend on where the buyer lives and how well you sell. On eBay.com the page lists an international fee of 1.65% of the total for US-registered sellers who do not use eBay International Shipping when the delivery or registered buyer address is outside the US. It also lists a below-standard surcharge of 6% added to final value fees the following month when your seller level is Below Standard.",
        "The first 250 listings each month are free in most categories. After that, the page says each extra listing costs $0.35. If you list a lot of products, keep an eye on this.",
        "Fees change. We checked these figures on 22 December 2026. Open the official page before you set prices, and use the rates it shows on the day.",
      ],
      widget: "fee-check",
    },
    {
      heading: "5. A worked example: one item, line by line",
      paragraphs: [
        "Here is a full example you can copy into any calculator. The numbers are made up to show the sums. They are not data about a real product.",
        "Assumptions: you sell a pet toy for $34.99 with free shipping. The supplier charges $14.00 for the item and $3.00 to ship it. There is no purchase tax. The category pays 13.6% plus $0.40.",
        "Landed cost is $14.00 + $3.00 = $17.00. The final value fee is 13.6% of $34.99, which is $4.76. Add the $0.40 per-order fee and the eBay cost is $5.16. eBay pays you $34.99 - $5.16 = $29.83.",
        "Net profit is $29.83 - $17.00 = $12.83. Margin is $12.83 / $34.99 = 36.7%. ROI is $12.83 / $17.00 = 75.5%.",
        "That looks healthy. Now add one cost the basic form leaves out. Say you pay for ads at 5% of the sale price. That is $1.75 on this order. Profit drops to $11.08, margin to 31.7%, and ROI to 65.2%. The ad rate is an assumption for the example. Use the rate you actually pay.",
      ],
      table: {
        caption: "Pet toy example, $34.99 with free shipping (assumed figures)",
        headers: ["Line", "Amount"],
        rows: [
          ["Sale total", "$34.99"],
          ["Landed cost (item $14.00 + supplier shipping $3.00)", "$17.00"],
          ["Final value fee (13.6%)", "$4.76"],
          ["Per-order fee (order over $10)", "$0.40"],
          ["Net profit before ads", "$12.83"],
          ["Margin / ROI before ads", "36.7% / 75.5%"],
          ["Net profit with a 5% ad rate ($1.75)", "$11.08"],
          ["Margin / ROI with ads", "31.7% / 65.2%"],
        ],
      },
    },
    {
      heading: "6. Work backwards: what price do you need?",
      paragraphs: [
        "A calculator that starts from a price is useful. A calculator that starts from the profit you want is better. You do not have to guess and try again.",
        "Here is the rule for eBay.com standard categories. Take your landed cost and add the per-order fee. Divide by one minus the fee rate minus your target margin. Use decimals. So with a 13.6% fee and a 20% target margin, you divide by 1 - 0.136 - 0.20 = 0.664.",
        "For the $17.00 landed cost above, that is ($17.00 + $0.40) / 0.664 = $26.20. Check it. The fee is $3.56 plus $0.40, so eBay pays you $22.24. Subtract the $17.00 landed cost and the profit is $5.24, which is 20.0% of the $26.20 price. Run it in the calculator to confirm.",
        "The table shows the same rule for five landed costs and five target margins. Each price is rounded to the nearest cent. It assumes the order is over $10 and no ad cost. If you pay ads, add your ad rate to the fee rate in the formula.",
        "The first column is also useful. It shows your break-even price, where profit is zero. The break-even price is landed cost plus $0.40, divided by 0.864. For a $17.00 cost that is $20.14. Any price below it loses money.",
      ],
      table: {
        caption: "Selling price needed for each target margin (13.6% fee, $0.40 per order, no ads)",
        headers: ["Landed cost", "Break-even", "10% margin", "15% margin", "20% margin", "25% margin", "30% margin"],
        rows: [
          ["$8.00", "$9.72", "$10.99", "$11.76", "$12.65", "$13.68", "$14.89"],
          ["$12.00", "$14.35", "$16.23", "$17.37", "$18.67", "$20.20", "$21.99"],
          ["$17.00", "$20.14", "$22.77", "$24.37", "$26.20", "$28.34", "$30.85"],
          ["$25.00", "$29.40", "$33.25", "$35.57", "$38.25", "$41.37", "$45.04"],
          ["$40.00", "$46.76", "$52.88", "$56.58", "$60.84", "$65.80", "$71.63"],
        ],
      },
    },
    {
      heading: "7. Costs that most calculators leave out",
      paragraphs: [
        "A profit number is only as good as its inputs. These are the costs that quietly shrink profit. Add the ones that apply to you.",
      ],
      subsections: [
        {
          heading: "Ads",
          paragraphs: [
            "If you promote a listing, the ad cost is part of the cost of that sale. Promoted Listings are optional, so they are not in the basic fee. You choose the rate, so enter your own rate. Our promoted listings calculator shows profit before and after an ad rate you type in.",
            "Do not average ads across all items. Ads often go on only some listings. Work out profit for each listing with its own ad rate.",
          ],
        },
        {
          heading: "Returns and refunds",
          paragraphs: [
            "A return can cost you the sale, the return label and sometimes the item. Rules differ by case, so check eBay's return pages for your situation. The simple way to plan is to pick a return rate from your own history, and count what an average return costs you. Our return cost calculator does that sum.",
            "Here is an example with assumed figures. You sell 40 of the pet toys in a month. Two come back. For each return, assume you refund the full price, lose the item (landed cost $17.00), pay a $6.00 return label, and get no fee credit. That is a worst case of $28.16 per return, or $56.32 for two. Without returns, 40 sales earn $513.20 at $12.83 each. With the two returns, they earn $431.22. One in twenty returns took 16% of the profit.",
          ],
        },
        {
          heading: "International fee and surcharges",
          paragraphs: [
            "The eBay.com fees page lists a 1.65% international fee on some cross-border sales, and a surcharge of 6% (or 7% after four months) when your seller level is Below Standard. It also lists a 5% surcharge, rising to 6%, for categories with a Very High item-not-as-described rate. If any of these apply to you, add the extra rate to the fee rate in your calculator.",
          ],
        },
        {
          heading: "Sales tax and purchase tax",
          paragraphs: [
            "The fee base includes sales tax where eBay collects it. That tax is not your money, but the fee is charged on it. Our tools let you enter buyer-paid tax so the fee comes out right. If you pay tax on your own purchase and cannot claim it back, put it in the landed cost.",
          ],
        },
        {
          heading: "Your own time",
          paragraphs: [
            "Time is not a line in the calculator, but it matters. If a $2 profit takes ten minutes to list, pack and answer, you are paid $12 an hour before your other costs. Set a minimum profit per order that is worth your time.",
          ],
        },
      ],
    },
    {
      heading: "8. Margin, ROI and markup are not the same",
      paragraphs: [
        "Three words get mixed up. Mixing them leads to wrong prices.",
        "Margin is profit divided by the selling price. It can never be more than 100%. Use it to see how much of each sale you keep.",
        "ROI is profit divided by what you spent. It can be above 100%. Use it to compare products, or to see how fast cash comes back.",
        "Markup is the selling price minus the cost, divided by the cost. It ignores fees. A 100% markup on a $10 item means a $20 price. After 13.6% plus $0.40, profit on that sale is only $6.88, which is a 34.4% margin. That is not 100% of anything.",
        "Pick one measure and stay with it. We suggest you set a minimum margin to protect each sale, and watch ROI to choose where to spend your money.",
      ],
    },
    {
      heading: "9. More worked examples: where thin margins hide",
      paragraphs: [
        "The same fee rate hits cheap and expensive items very differently. These three examples use the same method as the pet toy. All figures are assumptions for practice.",
        "Low-price item: sale $19.99, landed cost $14.00. The fee is 13.6% of $19.99 = $2.72, plus $0.40 = $3.12. Profit is $2.87. Margin 14.4%, ROI 20.5%. A small ad or one return wipes this profit out.",
        "Very low-price item: sale $9.99, landed cost $6.50. The order is $10.00 or less, so the per-order fee is $0.30. The fee is $1.36 + $0.30 = $1.66. Profit is $1.83. Margin 18.3%, ROI 28.2%. The profit looks fine in percent but is small in money.",
        "Higher-price item: sale $49.99, landed cost $31.00. The fee is $6.80 + $0.40 = $7.20. Profit is $11.79. Margin 23.6%, ROI 38.0%. More money per sale, and still a healthy margin.",
      ],
      table: {
        caption: "Same fee rules, different results (assumed figures, no ads, no returns)",
        headers: ["Sale price", "Landed cost", "eBay fees", "Net profit", "Margin", "ROI"],
        rows: [
          ["$9.99", "$6.50", "$1.66", "$1.83", "18.3%", "28.2%"],
          ["$19.99", "$14.00", "$3.12", "$2.87", "14.4%", "20.5%"],
          ["$34.99", "$17.00", "$5.16", "$12.83", "36.7%", "75.5%"],
          ["$49.99", "$31.00", "$7.20", "$11.79", "23.6%", "38.0%"],
        ],
      },
    },
    {
      heading: "10. Free shipping or buyer pays: what changes in the sums",
      paragraphs: [
        "The fee base includes the shipping a buyer pays. That means charging shipping does not give you a fee-free extra. eBay takes its percentage on it.",
        "Example with assumed figures. You can list at $34.99 with free shipping, or at $29.99 plus $4.99 shipping. The buyer pays about the same in both cases. The fee is $5.16 either way, because $34.99 and $34.98 are almost the same total. Profit is $12.83 or $12.82.",
        "So the choice is not about the fee. It is about how buyers react and about your real shipping cost. If your label costs more than the shipping you charge, you pay the gap. Our shipping profit calculator compares both setups side by side, and our shipping costs guide goes deeper.",
      ],
    },
    {
      heading: "11. A monthly profit check",
      paragraphs: [
        "A single sale tells you little. A month tells you more. Once a month, list your orders and total the real numbers.",
        "Add up sales, then every eBay fee, ad charge, refund, supplier cost and shipping cost. Subtract. That is your real profit for the month. Divide by the sales to see your true margin. If the true margin is lower than your calculator margin, you are missing a cost. Find it.",
        "Check three more things. First, look for products with profit under your minimum. Raise the price, or stop selling them. Second, look for products that earn most of your profit. Protect them. Third, check your seller level. A surcharge for a low level is a cost you can often avoid.",
        "Keep your landed cost updated. Suppliers change prices. If a cost rises by $2 and your price stays the same, margin falls on every sale. Many sellers do not notice for weeks.",
      ],
    },
    {
      heading: "12. Common profit mistakes",
      paragraphs: [
        "These are the mistakes we see most in seller questions and forum threads. You can avoid every one of them.",
      ],
      bullets: [
        "Calculating the fee on the item price only. The fee is on the whole order total.",
        "Using a fee rate from an old blog post. Check eBay's page.",
        "Forgetting the per-order fee on cheap items. It is a bigger share of a small sale.",
        "Leaving out supplier shipping or tax in the landed cost.",
        "Ignoring ads, returns and surcharges.",
        "Pricing from the lowest competitor, not from your own cost.",
        "Confusing margin, ROI and markup.",
        "Never updating costs after the supplier changes a price.",
      ],
    },
    {
      heading: "13. How to use our tools together",
      paragraphs: [
        "Start with the break-even calculator. It gives the lowest price that covers your costs. Then use the profit calculator to test the price you plan to list. Use the fee calculator when you only need the fee. Use the dropshipping profit calculator when you also want to include ads and returns, and see profit per month.",
        "Every tool uses the numbers you type in. They do not fetch live eBay prices or sales. That is on purpose. You stay in control, and you can check each figure against eBay's own pages.",
      ],
    },
    {
      heading: "14. Frequently asked questions",
      paragraphs: [
        "How do I calculate profit on an eBay sale? Add up the sale total, then subtract your landed cost, the eBay fees on the whole order total, and any ad and return costs. What is left is net profit. Divide it by the sale price for your margin.",
        "What is a good profit margin on eBay? It depends on your costs, your time and your category, so there is no single answer. A sensible way is to set a minimum profit in money and a minimum margin, and refuse sales below both. Our tools show the margin for any price you try.",
        "Does eBay charge fees on shipping? On eBay.com the fees page says the total sale amount includes shipping paid by the buyer, so the final value fee applies to it. There are listed exceptions, for example for some international shipping cases. Read the page for your situation.",
        "What are the eBay fees in 2026? On eBay.com most categories pay 13.6% of the total sale up to $7,500 plus $0.30 per order of $10 or less or $0.40 per order over $10, according to eBay's fees page that we checked on 22 December 2026. Some categories differ. Fees change, so check the page.",
        "Is a 20% margin good enough? It can be, if the money per sale is worth your time and returns stay low. A 20% margin on a $10 item is $2. Test your price in a calculator with ads and an expected return rate before you decide.",
        "How do I price an item to make a set profit? Use the backwards formula: landed cost plus per-order fee, divided by one minus the fee rate minus your target margin. The table in this guide shows prices for common cases, and our calculators do the sum for you.",
        "Do I need to count my own time? Not inside the calculator, but yes in your decision. If the profit per order is too small for the time it takes, the order is not worth it, even if the calculator shows a profit.",
        "Do calculators include Promoted Listings? Only if you enter an ad rate. Ads are optional, so a basic fee calculation does not include them. Add your own rate when you promote a listing.",
      ],
    },
  ],
  tools: [
    { label: "eBay profit calculator", href: "/free-tools/profit-margin-calculator" },
    { label: "eBay fee calculator", href: "/free-tools/ebay-fee-calculator" },
    { label: "eBay break-even calculator", href: "/free-tools/ebay-break-even-calculator" },
    { label: "eBay dropshipping profit calculator", href: "/free-tools/ebay-dropshipping-profit-calculator" },
  ],
  sources: [
    { label: "eBay.com selling fees", url: "https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4822", checkedAt: "2026-12-22" },
    { label: "eBay Seller Center: preparing your shipment", url: "https://www.ebay.com/sellercenter/shipping/preparing-your-shipment", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
