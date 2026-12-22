import type { ToolGuide } from "./types";

// Examples: item sold at $40, product cost $18, delivery $4, eBay.com 13.6% + $0.40. The ad rate is charged on the total sale amount.
export const promotedListingsGuide: ToolGuide = {
  checked: "22 December 2026",
  shortAnswer: "A Promoted Listings ad fee is extra. It is charged only on a sale that came through the ad, and it comes on top of the normal eBay fees. On a $40 sale that earns $12.16 before ads, a 10% ad rate costs $4.00 and leaves $8.16. The most you could pay before that sale loses money is 30.4%. Enter your numbers above to see yours.",
  shotCaption: "The calculator with an example filled in: profit before the ad, profit after it, and the break-even ad rate.",
  sections: [
    {
      id: "what-is",
      title: "What Promoted Listings are, in plain words",
      paragraphs: [
        "Promoted Listings is eBay's paid advertising for sellers. You pay to show your listing in more places and in higher positions, such as search results and sponsored sections on other item pages. eBay describes the standard version as a cost-per-sale tool: you choose an ad rate and pay it only when a buyer clicks your promoted listing and then buys.",
        "That last point is the key. You do not pay for impressions or clicks in the standard version. You pay a percentage of the sale, and only for sales eBay attributes to the ad. The fee is in addition to your other eBay fees.",
        "Eligibility rules apply. eBay says Promoted Listings Standard is available to sellers with an Above Standard or Top Rated seller level and enough account activity. Check your Seller Hub for what is open to you.",
      ],
    },
    {
      id: "how-fee-works",
      title: "How the ad fee is worked out",
      paragraphs: [
        "You pick an ad rate for each listing or campaign. When a promoted sale happens, eBay charges that rate on the total sale amount. In the general strategy the rate you can choose runs from 2% up to 100% according to sellers' tool pages, though eBay shows a suggested rate and a trending range for each listing in your campaign tool.",
        "On the UK site, eBay notes that your local VAT rate may be added to the ad fee. Fees show in your payments tab or on your monthly invoice. Always read the fee detail in your own account, because rates and rules change.",
        "The calculator does the same arithmetic. It adds the ad fee to the normal fees, then shows profit after everything.",
      ],
    },
    {
      id: "example",
      title: "Worked example: what an ad rate does to profit",
      paragraphs: [
        "Start with a $40 sale of an item that cost $18, with $4 delivery. On eBay.com the normal fees are 13.6% of $40 plus $0.40, which is $5.84. Profit before ads is $40 − $5.84 − $22 = $12.16.",
        "Now add an ad rate. The ad fee is the rate times $40. The table shows profit at four ad rates.",
      ],
      table: {
        caption: "Profit on one promoted $40 sale at different ad rates (eBay.com US)",
        headers: ["Ad rate", "Ad fee", "Total eBay fees", "Net profit", "Margin"],
        rows: [
          ["0% (no ad)", "$0.00", "$5.84", "$12.16", "30.4%"],
          ["2%", "$0.80", "$6.64", "$11.36", "28.4%"],
          ["5%", "$2.00", "$7.84", "$10.16", "25.4%"],
          ["10%", "$4.00", "$9.84", "$8.16", "20.4%"],
        ],
      },
      after: [
        "At 10%, the ad takes a third of the profit on this sale. If the ad did not change whether the buyer purchased, you simply gave away $4.",
      ],
    },
    {
      id: "break-even-rate",
      title: "The break-even ad rate",
      paragraphs: [
        "The highest ad rate you can pay and still make zero profit is your profit before ads divided by the order total. Here that is $12.16 ÷ $40 = 30.4%. Above that rate, the sale makes a loss.",
        "Do not aim for the break-even rate. It is a ceiling, not a target. Pay a rate that leaves a profit you are happy with. If a sale only works at a 2% ad rate, the item has very little room for ads.",
        "If your break-even rate is low, such as under 5%, the product is a poor candidate for ads. Improve the margin first, with a better supplier price or a smaller delivery cost, then think about promotion.",
      ],
    },
    {
      id: "incremental",
      title: "The question that matters: would it have sold anyway?",
      paragraphs: [
        "A promoted sale is not necessarily an extra sale. Some buyers who click a promoted listing would have found and bought the item without the ad. You still pay the fee on those sales. That is the hidden cost of any cost-per-sale ad.",
        "A practical way to think about it: the ad pays off only on the sales it caused. If half of your promoted sales would have happened anyway, the real cost of the ad on the extra sales is double the stated rate. So a 10% ad rate behaves like a 20% rate on the sales the ad actually created.",
        "You cannot measure this perfectly. But you can compare. Run the ad on some listings and not on similar ones. Compare sales over several weeks. Or look at the Promoted Listings report in Seller Hub, which shows sales attributed to the ad. If sales do not rise when you add the ad, you are probably paying for sales you would have had anyway.",
      ],
    },
    {
      id: "when-worth-it",
      title: "When ads are more likely to pay off",
      paragraphs: [
        "Ads are not good or bad in general. They suit some products and some stages.",
      ],
      list: [
        "New listings with no sales history. They have little visibility, and a few early sales can help them rank.",
        "Products with a healthy margin. A 25% margin can carry a 5% to 8% ad rate. A 6% margin cannot.",
        "Items with many competing listings, where position matters.",
        "Listings that already convert well. Ads send more buyers to a listing; they do not fix a weak one.",
        "Short, planned pushes such as a seasonal peak, instead of ads running at a high rate all year.",
      ],
      after: [
        "On the other side, ads rarely help a listing with poor photos, a vague title, a high price compared with sold prices, or low stock. eBay's own guidance on its suggested ad rate says that when you raise the ad rate, your listing can show more often and in more places, but other factors still decide whether it sells. Price competitively and improve the listing first.",
      ],
    },
    {
      id: "rate-setting",
      title: "How to set an ad rate",
      paragraphs: [
        "Start with the break-even rate from the calculator. Take about a third to a half of it as your maximum, so that a promoted sale still leaves real profit. Then compare with eBay's suggested rate for the listing.",
        "If the suggested rate is above your maximum, you have two choices: do not promote that listing, or raise the price or cut the cost so the margin allows it. Do not pay a rate that turns a sale into a loss just to appear higher.",
        "Review monthly. Rates that worked in a quiet month may not work in a busy one. Lower the rate on listings that sell without help and raise it carefully on listings that need visibility.",
      ],
    },
    {
      id: "mistakes",
      title: "Mistakes to avoid",
      paragraphs: [
        "Promoting every listing at the same rate is the most common one. Margins differ, so the right rate differs. Another is ignoring the fee on shipping: the ad rate applies to the total sale amount, which includes the shipping you charge.",
        "Sellers also forget that promoted sales are still subject to returns. A refunded sale can leave you without the ad fee back, depending on eBay's rules at the time, so read the current terms in your account.",
        "Finally, watch the trend, not one sale. A single promoted sale tells you nothing. Look at a month of sales, with and without ads, and compare profit, not just revenue.",
      ],
    },
  ],
  faq: [
    { question: "Are eBay Promoted Listings worth it?", answer: "It depends on your margin and on whether the ad causes extra sales. If the ad rate is a small part of your profit and sales rise, yes. If sales stay the same, you are paying for sales you would have had anyway." },
    { question: "When do I pay for Promoted Listings Standard?", answer: "eBay describes it as a cost-per-sale tool. You pay the ad rate only when a sale is attributed to the promoted listing." },
    { question: "Is the ad fee on top of final value fees?", answer: "Yes. The ad fee is additional to other eBay listing and selling fees." },
    { question: "What ad rate should I choose?", answer: "Use the break-even rate as a ceiling and choose a lower rate that leaves a profit you accept. Compare it with eBay's suggested rate." },
    { question: "Who can use Promoted Listings Standard?", answer: "eBay says it is available to Above Standard and Top Rated sellers with enough account activity. Check your account for your own eligibility." },
    { question: "Does VAT apply to the ad fee?", answer: "On eBay UK, eBay says your local VAT rate may be added to the ad fee. Check your invoice." },
    { question: "How do I know if the ad caused the sale?", answer: "You cannot be sure, but you can compare similar listings with and without ads over several weeks, and use the Promoted Listings report in Seller Hub." },
    { question: "Does the calculator store my numbers?", answer: "No. It runs in your browser." },
  ],
  related: ["profit-margin-calculator", "ebay-break-even-calculator", "ebay-fee-calculator", "ebay-sell-through-rate-calculator"],
  sources: [
    { label: "eBay: Promoted Listings Standard (US help page)", url: "https://www.ebay.com/help/selling/listings/promoted-listings-overview/promoted-listings-standard?id=4164" },
    { label: "eBay UK: Promoted Listings FAQs", url: "https://pages.ebay.co.uk/promote-your-listings/faq/b2c" },
    { label: "eBay Community: suggested ad rate deep dive", url: "https://community.ebay.com/forum/announcements-57928/topic/promote-with-confidence-a-deep-dive-into-suggested-ad-rate-8968/" },
    { label: "FlowLister: promoted listings ad rate calculator (ad rate range)", url: "https://flowlister.com/tools/promoted-listings-calculator/" },
  ],
};
