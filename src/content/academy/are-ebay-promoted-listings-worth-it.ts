import type { GrowthGuide } from "@/content/growth-guides";

export const promotedWorthIt: GrowthGuide = {
  slug: "are-ebay-promoted-listings-worth-it", title: "eBay Promoted Listings: Are They Worth It? Rates and Profit",
  description: "eBay Promoted Listings explained: how ad fees work, General vs Priority ads, your break-even ad rate and when ads pay off, with worked profit examples.",
  primaryKeyword: "ebay promoted listings", region: "US, UK and Australia", status: "published", datePublished: "2027-01-04T06:00:00Z", dateModified: "2026-12-22",
  topic: "Fees", readingMinutes: 18,
  lead: "eBay Promoted Listings can add sales, but every promoted sale carries an extra fee. Whether it is worth it depends on your margin and on one hard question: would the sale have happened without the ad?",
  introSummary: "eBay Promoted Listings (General strategy) is a cost-per-sale ad. You choose an ad rate and pay it only on sales that came through the ad, on top of normal fees. On a $40 sale earning $12.16 before ads, a 10% ad rate costs $4.00 and leaves $8.16. The most you could pay before that sale loses money is 30.4%.",
  processFlowTitle: "Deciding on an ad rate",
  processFlow: ["Profit before ads", "Break-even rate", "Set a ceiling", "Compare to suggested rate", "Test", "Review monthly"],
  sections: [
    { heading: "1. What eBay Promoted Listings are", paragraphs: [
      "Promoted Listings is eBay's paid advertising for sellers. You pay to show your listing in more places and in higher positions, such as search results and sponsored sections on other item pages. eBay describes the standard version as a cost-per-sale tool: you choose an ad rate and pay it only when a buyer clicks your promoted listing and then buys.",
      "You do not pay for impressions or clicks in the standard version. You pay a percentage of the sale, and only for sales eBay attributes to the ad. The fee is in addition to your other eBay fees.",
      "eBay says Promoted Listings Standard is available to sellers with an Above Standard or Top Rated seller level and enough account activity. Check Seller Hub for what is open to you.",
    ] },
    { heading: "2. How eBay Promoted Listings fees are worked out", figure: { src: "/images/guides/ebay-seller-hub-active-listings-ads.png", alt: "Seller Hub active listings table with the Promoted Listings column showing ad rate and suggested ad rate", caption: "The Promoted Listings column in Seller Hub shows your ad rate and eBay's suggested ad rate for each listing. Our own screenshot, December 2026. Your screen may look different by country and account." }, paragraphs: [
      "You pick an ad rate for each listing or campaign. When a promoted sale happens, eBay charges that rate on the total sale amount. Sellers' tool pages describe a general strategy rate range from 2% up to 100%, and eBay shows a suggested rate for each listing in its campaign tool.",
      "On the UK site, eBay notes that your local VAT rate may be added to the ad fee. Fees show in your payments tab or on your monthly invoice. Always read the fee detail in your own account, because rates and rules change.",
    ] },
    { heading: "3. What an ad rate does to profit", paragraphs: [
      "Start with a $40 sale of an item that cost $18, with $4 delivery. On eBay.com the normal fees are 13.6% of $40 plus $0.40, which is $5.84. Profit before ads is $12.16.",
      "Now add an ad rate. The ad fee is the rate times the total sale amount.",
    ], table: { caption: "Profit on one promoted $40 sale (eBay.com US)", headers: ["Ad rate", "Ad fee", "Total eBay fees", "Net profit", "Margin"], rows: [["0% (no ad)", "$0.00", "$5.84", "$12.16", "30.4%"], ["2%", "$0.80", "$6.64", "$11.36", "28.4%"], ["5%", "$2.00", "$7.84", "$10.16", "25.4%"], ["10%", "$4.00", "$9.84", "$8.16", "20.4%"]] },
      },
    { heading: "4. Find your break-even ad rate", paragraphs: [
      "The highest ad rate you can pay and still make zero profit is your profit before ads divided by the order total. Here that is $12.16 ÷ $40 = 30.4%. Above that rate, the sale makes a loss.",
      "Do not aim for the break-even rate. It is a ceiling, not a target. Pay a rate that leaves a profit you are happy with. If your break-even rate is under about 5%, the product is a poor candidate for ads. Improve the margin first.",
      "Enter your own numbers in the Promoted Listings calculator to see yours.",
    ], figure: { src: "/images/tools/ebay-promoted-listings-calculator-screenshot.png", alt: "Promoted listings calculator showing profit before and after an ad rate", caption: "The Promoted Listings calculator with an example filled in." } },
    { heading: "5. The question that matters: would it have sold anyway?", paragraphs: [
      "A promoted sale is not necessarily an extra sale. Some buyers who click a promoted listing would have found and bought the item without the ad. You still pay the fee on those sales.",
      "A practical way to think about it: the ad pays off only on the sales it caused. If half of your promoted sales would have happened anyway, the real cost of the ad on the extra sales is double the stated rate. A 10% ad rate behaves like a 20% rate on the sales the ad created.",
      "You cannot measure this perfectly, but you can compare. Run the ad on some listings and not on similar ones. Compare sales over several weeks. Look at the Promoted Listings report in Seller Hub, which shows sales attributed to the ad.",
    ] },
    { heading: "6. When ads are more likely to pay off", paragraphs: [
      "Ads are not good or bad in general. They suit some products and some stages.",
    ], bullets: ["New listings with no sales history, where a few early sales can help.", "Products with a healthy margin. A 25% margin can carry a 5% to 8% ad rate. A 6% margin cannot.", "Items with many competing listings, where position matters.", "Listings that already convert well. Ads send buyers to a listing; they do not fix a weak one.", "Short, planned pushes such as a seasonal peak."] },
    { heading: "7. When ads are less likely to help", paragraphs: [
      "Ads rarely help a listing with poor photos, a vague title, a price well above sold prices, or low stock. eBay's own guidance on its suggested ad rate says that when you raise the ad rate, your listing can show more often and in more places, but other factors still decide whether it sells. Price competitively and improve the listing first.",
      "Ads also tend to help less on items with little competition, where buyers already find you, and on very low-margin items.",
    ] },
    { heading: "8. How to set an ad rate", paragraphs: [
      "Start with the break-even rate from the calculator. Take about a third to a half of it as your maximum, so that a promoted sale still leaves real profit. Then compare with eBay's suggested rate for the listing.",
      "If the suggested rate is above your maximum, you have two choices: do not promote that listing, or raise the price or cut the cost so the margin allows it. Do not pay a rate that turns a sale into a loss just to appear higher.",
      "Review monthly. Lower the rate on listings that sell without help and raise it carefully on listings that need visibility.",
    ] },
    { heading: "9. Mistakes to avoid", paragraphs: [
      "Promoting every listing at the same rate is the most common one. Margins differ, so the right rate differs. Another is ignoring the fee on shipping: the ad rate applies to the total sale amount, which includes the shipping you charge.",
      "Sellers also forget that promoted sales are still subject to returns. Read the current terms in your account to see how ad fees are treated on refunds.",
      "Finally, watch the trend, not one sale. Look at a month of sales, with and without ads, and compare profit, not just revenue.",
    ] },
    { heading: "10. Frequently asked questions", paragraphs: [
      "When do I pay for Promoted Listings Standard? eBay describes it as cost-per-sale. You pay only when a sale is attributed to the promoted listing.",
      "Is the ad fee on top of final value fees? Yes. It is additional to other eBay listing and selling fees.",
      "What ad rate should I choose? Use the break-even rate as a ceiling and choose a lower rate that leaves a profit you accept.",
      "Does VAT apply to the ad fee? On eBay UK, eBay says VAT may be added. Check your invoice.",
      "How long does a click count for? Under the General strategy, eBay's help page says 30 days from a click on your ad.",
      "Do I pay if a buyer clicks my ad several times? No. eBay says you are charged once per sale, not per click.",
      "What is the difference between General and Priority? General charges a percentage of the sale only when it sells. Priority charges per valid click, whether or not the item sells.",
      "What is a good ROAS? There is no single answer, because ROAS ignores your product cost. Turn sales into profit first, using your margin before ads.",
    ] },
  ],
  tools: [{ label: "Promoted Listings calculator", href: "/free-tools/ebay-promoted-listings-calculator" }, { label: "Profit calculator", href: "/free-tools/profit-margin-calculator" }, { label: "Break-even calculator", href: "/free-tools/ebay-break-even-calculator" }],
  sources: [
    { label: "eBay: Promoted Listings Standard", url: "https://www.ebay.com/help/selling/listings/promoted-listings-overview/promoted-listings-standard?id=4164", checkedAt: "2026-12-22" },
    { label: "eBay: Promoted Listings Priority strategy", url: "https://www.ebay.com/help/selling/listings/promoted-listings-overview/promoted-listings-advanced?id=5295", checkedAt: "2026-12-22" },
    { label: "eBay: adding Best Offer (Promoted Listings fee on accepted offers)", url: "https://www.ebay.com/help/selling/listings/selling-buy-now/adding-best-offer-listing?id=4144", checkedAt: "2026-12-22" },
    { label: "eBay: selling fees", url: "https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4822", checkedAt: "2026-12-22" },
    { label: "eBay UK: Promoted Listings FAQs", url: "https://pages.ebay.co.uk/promote-your-listings/faq/b2c", checkedAt: "2026-12-22" },
    { label: "eBay Community: suggested ad rate deep dive", url: "https://community.ebay.com/forum/announcements-57928/topic/promote-with-confidence-a-deep-dive-into-suggested-ad-rate-8968/", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
