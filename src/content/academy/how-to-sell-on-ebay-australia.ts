import type { GrowthGuide } from "@/content/growth-guides";

// Facts: eBay.com.au Seller Hub page and help page, "Important changes to eBay selling" (effective 12 May 2026), selling fees without a Pro plan, payouts help page, Seller Centre update page and the January 2026 seller news, checked 22 December 2026. Examples are plain arithmetic. Fees include GST as eBay shows them.
export const guide: GrowthGuide = {
  slug: "how-to-sell-on-ebay-australia",
  title: "eBay Seller Hub Australia: Setup, Tabs, Fees and Payouts",
  description: "eBay Seller Hub Australia explained: how to open it, what each tab does, free selling up to $25,000, Pro plans, fees, Buyer Protection, GST and payouts.",
  primaryKeyword: "ebay seller hub australia",
  region: "Australia",
  status: "published",
  datePublished: "2027-05-13T06:00:00Z",
  dateModified: "2026-12-22",
  topic: "Start selling",
  readingMinutes: 16,
  lead: "eBay Seller Hub is the free control panel for everything you sell on eBay Australia. Since 12 May 2026, selling in Australia also works differently. Casual sellers can sell with no transaction fees up to a yearly limit. Store plans became Pro plans. Some tools now need a Pro plan. This guide shows you how to open Seller Hub, what each tab does, how the new fee rules work and how you get paid, using eBay's own pages checked on 22 December 2026.",
  introSummary: "eBay Seller Hub Australia is a free tool at ebay.com.au/sh/ovw that combines orders, listings, performance, payouts and reports in one place. eBay's help page says you need at least one sale to use it. Since 12 May 2026, Australian sellers with up to AU$25,000 in 12-month sales and no Pro plan pay no transaction fees.",
  processFlowTitle: "How to start selling on eBay Australia",
  processFlow: ["Register and verify", "Open Seller Hub", "Pick free selling or a Pro plan", "List and post", "Check payouts and performance"],
  sections: [
    {
      heading: "1. What Seller Hub is",
      paragraphs: [
        "Seller Hub is one place to manage your eBay business. eBay Australia describes it as a single tool for managing, reviewing and growing an eBay business. It combines the listing, reporting and order management features that used to sit in My eBay, Selling Manager and Selling Manager Pro.",
        "It is free to use. eBay's help page says so. You do not pay extra for Seller Hub itself, but some features inside it need a Pro plan, which we explain in section 6.",
        "You can use Seller Hub to manage listings, orders and reports, to build dashboards that track listing activity, sales, costs and traffic, to see your payouts, and to get personalised tips on how to improve.",
      ],
    },
    {
      heading: "2. How to open Seller Hub in Australia",
      paragraphs: [
        "Go to ebay.com.au/sh/ovw and sign in with your eBay account. eBay's Seller Centre page says you opt in at that address.",
        "One detail needs care. eBay's help page says you need at least one sale before you can use Seller Hub. The Seller Centre page does not mention this rule. Because the two pages differ, check what your own account shows. If you are brand new and cannot open it yet, list an item first, then come back after your first sale.",
        "Before any of that, you need a registered seller account. eBay Australia's selling help says registering involves confirming your identity, your bank account for payouts and your business details if they apply. Payouts go to your linked Australian bank account.",
      ],
    },
    {
      heading: "3. The Seller Hub tabs, one by one", figure: { src: "/images/guides/ebay-seller-hub-menus.png", alt: "The Seller Hub menu bar on eBay Australia with the Orders, Listings, Payments and Research menus open", caption: "The Seller Hub menu bar on eBay Australia, with four menus open. Our own screenshot, December 2026. Your screen may look different by country and account." },
      paragraphs: [
        "Seller Hub is made of tabs. Some are for every seller. A few are only for Pro sellers. Here is the list from eBay's help page and Seller Centre page.",
      ],
      table: {
        caption: "Seller Hub tabs on eBay Australia",
        headers: ["Tab", "What it does", "Who gets it"],
        rows: [
          ["Overview", "A snapshot of your business, with tasks, orders, listings, feedback and frequently used actions. eBay's Seller Centre says it has 15 customisable modules.", "All sellers"],
          ["Orders", "View sales by period or by status, such as awaiting payment, awaiting dispatch, paid and dispatched, cancelled, return requests or Resolution Centre requests. Buy shipping labels, upload tracking and set return rules.", "All sellers"],
          ["Listings", "Create and manage listings, use templates and business policies, add photos and edit several listings at once. You can hold up to 5,000 drafts or scheduled posts. Unpublished drafts expire after 30 days.", "All sellers. Multi-variation and bulk listing tools need a Pro plan."],
          ["Marketing", "Connect listings to social media. Pro Basic, Featured or Anchor plans add volume pricing, coupons and sales events.", "Partly Pro"],
          ["Advertising", "Create and manage ad campaigns.", "All sellers"],
          ["Subscriptions", "Manage your Pro plan and store.", "All sellers"],
          ["Performance", "Sales, selling costs, traffic and traffic sources, plus your current seller level, with charts you can drill into.", "All sellers"],
          ["Payments", "Track pending and available funds, payouts and expenses, run transaction reports, and change your bank details or payout schedule.", "Sellers whose payments eBay manages"],
          ["Research", "Product Research to see competitor activity and ways to improve listings, plus listing, sourcing, pricing and restocking advice.", "Pro sellers"],
          ["Reports", "CSV or XLSX reports and bulk uploads.", "Pro sellers"],
        ],
      },
      subsections: [
        {
          heading: "Which tab to check first each day",
          paragraphs: [
            "Start with Overview to see what needs attention. Open Orders to ship anything awaiting dispatch. Check Performance weekly. Check Payments when you expect a payout. This takes ten minutes once you are used to it.",
          ],
        },
      ],
    },
    {
      heading: "4. Running reports from Seller Hub",
      paragraphs: [
        "You can export your orders. eBay's help page says the Orders report is a CSV file of the data on the Manage orders page. You can download all orders in the current results, or select individual orders and choose More, then Download selected. The columns differ from the older File Exchange and Selling Manager exports. The orders report download is a Pro feature.",
        "For sales and cost reports, open the Performance tab and go to the Sales section. Choose a time period and a comparison period, then select Generate Report. You can also download a listings sales report.",
        "Why does this matter? A simple monthly export gives you a record for tax and for your own profit sums. Keep one every month. We cannot give tax advice. Ask the ATO or an accountant what records you must keep.",
      ],
    },
    {
      heading: "5. The big change on 12 May 2026",
      paragraphs: [
        "eBay Australia's page called Important changes to eBay selling lists these changes, effective 12 May 2026.",
      ],
      bullets: [
        "Store subscriptions were renamed Pro subscriptions. Existing Store subscribers moved to the matching Pro plan. Monthly fees and transaction fees stayed the same.",
        "A new Pro Starter plan was added, with no monthly cost and a 13.4% final value fee (including GST).",
        "Free selling: Australia-based sellers with up to AU$25,000 in sales over the past 12 months pay no transaction fees across all categories. Pro subscribers, including Pro Starter, are not eligible.",
        "Buyer Protection was included on every purchase from 12 May.",
        "Multi-quantity, multi-variation and bulk listings became Pro-only. Volume pricing and API or third-party integrations need Pro Basic or above.",
      ],
      subsections: [
        {
          heading: "A word of caution on older guides",
          paragraphs: [
            "Many blogs and videos about Seller Hub were written before May 2026. They talk about Stores, not Pro plans, and they may show old fees. If a guide mentions an eBay Store subscription in Australia, check the date. Always trust eBay's current pages.",
          ],
        },
      ],
    },
    {
      heading: "6. Free selling or a Pro plan: which one?",
      paragraphs: [
        "eBay's fee page says it is free for Australia-based sellers who are not Pro sellers to sell on eBay.com.au. The conditions are: a registration address in Australia, no eBay Pro plan, and sales of AU$25,000 or less in the past 12 months. Eligible sellers pay no final value fees. Fees may still apply for optional upgrades or overseas delivery.",
        "The page that announced the change adds a clear rule. The AU$25,000 amount is an eligibility limit, not a fee-free allowance. Sellers who sell more than AU$25,000 in a rolling 12 months are moved automatically to Pro Starter.",
      ],
      table: {
        caption: "Selling plans on eBay Australia from 12 May 2026",
        headers: ["Plan", "Monthly fee (incl. GST)", "Final value fee (incl. GST)", "Notes"],
        rows: [
          ["Free selling", "AU$0", "None", "Up to AU$25,000 in sales a year. Buyers pay a Buyer Protection fee of 4 to 8% of the item price. Chat support 24/7."],
          ["Pro Starter", "AU$0", "13.4%", "Unlimited sales."],
          ["Pro Basic", "AU$27.45", "8.0 to 13.1%", "Adds API and integrations, marketing and discount tools, scaling support."],
          ["Pro Featured", "AU$82.45", "7.3 to 11.8%", "Same features as Pro Basic."],
          ["Pro Anchor", "AU$604.95", "6.82 to 11.11%", "Same features as Pro Basic."],
        ],
      },
      subsections: [
        {
          heading: "What free selling does not include",
          paragraphs: [
            "Free selling pays out on demand only. Choosing your own carrier or scheduling payouts needs Pro. Multi-quantity listings and variations need Pro. Volume discounts, seller coupons and API or third-party tools need Pro Basic or higher.",
            "You can change plans at any time, but cancelling Pro to use free selling is only possible with AU$25,000 or less in sales over the past 12 months. Cancellations and downgrades take effect at the start of the next month. Upgrades take effect immediately.",
          ],
        },
      ],
    },
    {
      heading: "7. Buyer Protection: who pays?",
      paragraphs: [
        "From 12 May, Buyer Protection is included on every purchase. For Pro sellers, it costs neither seller nor buyer. For non-Pro sellers, buyers pay a fee of 4 to 8% of the item price.",
        "eBay's Seller Centre page gives the tiered rate: 8% on the first $20, 6% up to $500, and 4% above that, plus $0.30 per item. It gives one example: a $10 item carries a $1.10 fee.",
        "Using that rule, we worked out a few more. These are our arithmetic, not eBay's examples.",
      ],
      table: {
        caption: "Buyer Protection fee for non-Pro sellers (our arithmetic from eBay's tiers)",
        headers: ["Item price", "Fee the buyer pays", "How we got it"],
        rows: [
          ["$10", "$1.10", "8% of $10 is $0.80, plus $0.30. This matches eBay's own example."],
          ["$50", "$3.70", "8% of $20 is $1.60. 6% of $30 is $1.80. Plus $0.30."],
          ["$100", "$6.70", "$1.60, plus 6% of $80 is $4.80, plus $0.30."],
          ["$600", "$34.70", "$1.60, plus 6% of $480 is $28.80, plus 4% of $100 is $4.00, plus $0.30."],
        ],
      },
      subsections: [
        {
          heading: "Why this matters for your price",
          paragraphs: [
            "The buyer sees the item price plus this fee. So a free selling seller's listing can look more expensive to a buyer than a similar Pro seller's listing. eBay says the listing tool shows the total buyer price and that non-Pro sellers may want to revise existing listing prices. Check what a buyer sees before you finalise your price.",
          ],
        },
      ],
    },
    {
      heading: "8. Other fees to know",
      paragraphs: [
        "These come from eBay's fee page for Australian sellers without a Pro plan. All amounts include GST unless stated.",
      ],
      bullets: [
        "Listings: the first 250,000 listings per month are free. Excess listings cost $1.00 each.",
        "List in 2 categories: $1.00. Subtitle: $2.20.",
        "International sales fee: 3% when the buyer's delivery address is outside Australia.",
        "Seller currency conversion charge: 3.25% for AU-registered sellers.",
        "Dispute fee: $24.20 per dispute.",
        "Below Standard performance fee: 5.5% of the sale total, rising to 6.6% after four or more consecutive months.",
        "GST: eBay says Australian GST of 10% applies to eBay fees, and fees are shown inclusive of GST unless you are registered for tax-exempt status with an ABN.",
      ],
      subsections: [
        {
          heading: "What the percentage is charged on",
          paragraphs: [
            "The page says the sale total includes the item price, postage and handling, and any tax or other applicable fees. So the fee is charged on the whole amount the buyer pays, not only on the item price.",
          ],
        },
      ],
    },
    {
      heading: "9. A worked example: Pro Starter and Pro Basic",
      paragraphs: [
        "Here is a simple sum for two Pro plans. We use the published figures. The Pro Basic rate is a range, from 8.0 to 13.1%, which depends on the category. We do not know your category, so we show both ends. These are illustrations only.",
        "Say you sell an item for $50 including postage. On Pro Starter, the final value fee is 13.4% of $50, which is $6.70. You keep $43.30 before your own costs. Free selling would have no final value fee on this sale, if you qualify, though the buyer pays a Buyer Protection fee on top.",
        "Now compare Pro Basic. Its monthly fee is $27.45. If your category's Pro Basic rate is 13.1%, you save 0.3 points of sales compared with Pro Starter. $27.45 divided by 0.003 is $9,150, so you would need about $9,150 a month in sales before the lower rate alone covers the plan. If your category rate is 8.0%, you save 5.4 points. $27.45 divided by 0.054 is about $508 a month.",
        "That is a huge gap. It shows why category matters. Before you pay for any Pro plan, look up the rate for your own category on eBay's Pro selling fees page, then do this sum. Our fee calculator and break-even calculator can help.",
      ],
    },
    {
      heading: "10. Getting paid",
      paragraphs: [
        "Payouts go to a transactional bank account. Savings accounts and PayPal cannot receive them. These facts come from eBay Australia's payouts page.",
      ],
      bullets: [
        "Sales proceeds usually show as Available funds within 48 hours of the buyer's payment. Holds can extend this.",
        "After a payout is sent, your bank typically makes the funds available in 1 to 2 business days.",
        "Non-Pro sellers get on-demand payouts only. You can request any amount of your available funds at any time.",
        "Pro sellers can choose daily, weekly, fortnightly or monthly payouts, plus on-demand requests.",
        "Weekly payouts start on Tuesdays and cover the previous Monday to Sunday. Fortnightly payouts go every second Tuesday. Monthly payouts go on the first Tuesday of the month.",
        "Funds in Processing or On hold cannot be requested.",
      ],
      subsections: [
        {
          heading: "Why a payout may be blocked",
          paragraphs: [
            "eBay lists reasons: registration discrepancies, compliance reasons, performance concerns such as customer claims or late deliveries, or an invalid payment method. Make sure the name and details you registered match your bank account.",
          ],
        },
      ],
    },
    {
      heading: "11. Postage and labels",
      paragraphs: [
        "eBay Australia's Seller Centre page says non-Pro sellers generally must buy labels on eBay. Exemptions apply to items under $20, items that fit in an envelope, items over 22 kg, and items over 104 cm long. Pro sellers can buy eBay labels or use their own carrier, such as Australia Post.",
        "eBay says Australia Post labels on eBay can be cheaper, with discounts of up to 25% on selected services. Prepaid satchels could be used until 1 June 2026.",
        "From 1 May 2026, for orders up to AU$750 bought with an eBay label, eBay handles item-not-arrived reports and the seller is not responsible for refunds. Other requests need a response within 3 business days.",
        "A dated note from eBay's January 2026 seller news: as of 11 January 2026, Sendle halted all parcel pickup and delivery bookings in Australia, so sellers could not create new Sendle labels through eBay. Check Seller Hub for the carriers available to you today.",
      ],
    },
    {
      heading: "12. What the AU$25,000 line means in dollars",
      paragraphs: [
        "The free selling limit is easy to say and easy to misjudge. Here is what it means in real money, using only the figures eBay publishes.",
        "AU$25,000 over a rolling 12 months is about AU$2,083 a month if sales are even. Most casual sellers sit well below that. If you sell AU$5,000 in a year, you pay no transaction fees under free selling. On Pro Starter, the same sales would carry 13.4%, which is AU$670 in fees.",
        "At AU$10,000 a year, Pro Starter would charge AU$1,340. At AU$20,000, it would charge AU$2,680. At the AU$25,000 limit, it would charge AU$3,350. Those are the amounts a free selling seller does not pay on the final value fee. They are real savings, so most small sellers should think hard before they choose a Pro plan they do not need.",
        "But free selling has trade-offs. Buyers pay a Buyer Protection fee on your listings. You get on-demand payouts only. You cannot use multi-quantity listings, variations or bulk listing tools. If you need those, you need a Pro plan, even at low sales.",
        "Watch the rolling window. It is based on the past 12 months, not the calendar year. A big month can push you over the line. Once you are over AU$25,000, eBay moves you to Pro Starter by default.",
      ],
      table: {
        caption: "Final value fee on Pro Starter at yearly sales levels (13.4% incl. GST, our arithmetic)",
        headers: ["Yearly sales", "Pro Starter fee at 13.4%", "Free selling transaction fee"],
        rows: [
          ["AU$5,000", "AU$670", "None, if eligible"],
          ["AU$10,000", "AU$1,340", "None, if eligible"],
          ["AU$20,000", "AU$2,680", "None, if eligible"],
          ["AU$25,000", "AU$3,350", "None, if eligible"],
        ],
      },
    },
    {
      heading: "13. Which seller are you?",
      paragraphs: [
        "Use these five profiles to pick a starting point. They are guides, not rules.",
      ],
      subsections: [
        {
          heading: "The clear-out seller",
          paragraphs: [
            "You sell your own things now and then. Free selling fits. You pay no transaction fees. You do not need bulk tools. Use Seller Hub to track orders and payouts.",
          ],
        },
        {
          heading: "The small reseller",
          paragraphs: [
            "You buy and sell a few items a week, under AU$25,000 a year. Free selling may still fit. Check that you do not need variations or a courier you choose. Keep an eye on the rolling total.",
          ],
        },
        {
          heading: "The seller with variations",
          paragraphs: [
            "You sell items in several sizes or colours in one listing. These need a Pro plan. Pro Starter has no monthly fee, so it is the lowest-cost way in. Compare its 13.4% against your margin.",
          ],
        },
        {
          heading: "The seller with tools and integrations",
          paragraphs: [
            "You use a listing app or inventory tool through the API. eBay says API and third-party integrations need Pro Basic or above. Do the Pro Basic sum from section 9 with your category rate before you commit.",
          ],
        },
        {
          heading: "The high-volume seller",
          paragraphs: [
            "You list thousands of items. Look at Pro Featured and Pro Anchor rate ranges, and compare the monthly fees of AU$82.45 and AU$604.95 against the fee saving at your sales level. Our break-even calculator and dropshipping profit calculator help with the sum.",
          ],
        },
      ],
    },
    {
      heading: "14. Your first 30 days on Seller Hub",
      paragraphs: [
        "A simple plan keeps you focused.",
      ],
      bullets: [
        "Days 1 to 3: Register as a seller. Confirm your identity and bank account.",
        "Days 4 to 7: Choose items. Check sold prices. Use the fee calculator.",
        "Days 8 to 14: List your items. Weigh each parcel and check label prices.",
        "After your first sale: Open Seller Hub at ebay.com.au/sh/ovw. Check Orders.",
        "Days 15 to 25: Ship on time. Upload tracking. Watch Payments for the first payout.",
        "Day 26 onwards: Open Performance. Review sales, costs and your seller level. Decide whether free selling still fits or whether a Pro plan would pay off.",
      ],
    },
    {
      heading: "15. Common mistakes",
      paragraphs: [
        "These are the mistakes we would watch for.",
      ],
      bullets: [
        "Following a guide that still talks about Stores in Australia.",
        "Forgetting the Buyer Protection fee that buyers see on a non-Pro listing.",
        "Not checking the AU$25,000 limit as your sales grow. Above it, you move to Pro Starter.",
        "Choosing Pro Basic without checking your category's rate.",
        "Trying to use variations or bulk listing on free selling.",
        "Expecting daily payouts without a Pro plan.",
        "Ignoring GST on fees.",
        "Not keeping a monthly export of your orders.",
      ],
    },
    {
      heading: "16. Frequently asked questions",
      paragraphs: [
        "What is eBay Seller Hub in Australia? It is eBay's free tool for managing listings, orders, performance, payouts and reports in one place. It combines features of My eBay, Selling Manager and Selling Manager Pro.",
        "How do I open Seller Hub? Go to ebay.com.au/sh/ovw and sign in. eBay's help page says you need at least one sale before you can use it.",
        "Is Seller Hub free? Yes. Some features inside it, such as bulk listing, the Research tab and Reports, need a Pro plan.",
        "Is it free to sell on eBay Australia? Since 12 May 2026, Australia-based sellers with up to AU$25,000 in sales in the past 12 months and no Pro plan pay no transaction fees. Optional upgrades or overseas delivery can still cost extra.",
        "What is Pro Starter? A Pro plan with no monthly fee and a 13.4% final value fee including GST, for sellers who sell more than AU$25,000 or want advanced tools.",
        "Who pays Buyer Protection? For Pro sellers, nobody pays an extra fee. For non-Pro sellers, buyers pay 4 to 8% of the item price, based on eBay's tiers, plus $0.30 per item.",
        "How do I get paid? Into a transactional bank account. Non-Pro sellers can request on-demand payouts of available funds. Pro sellers can set daily, weekly, fortnightly or monthly payouts.",
        "Do eBay fees include GST? eBay says fees are shown inclusive of GST, which is 10%, unless you are registered for tax-exempt status with an ABN.",
      ],
    },
  ],
  tools: [
    { label: "eBay fee calculator", href: "/free-tools/ebay-fee-calculator" },
    { label: "Profit calculator", href: "/free-tools/profit-margin-calculator" },
    { label: "Break-even calculator", href: "/free-tools/ebay-break-even-calculator" },
    { label: "eBay dropshipping profit calculator", href: "/free-tools/ebay-dropshipping-profit-calculator" },
  ],
  sources: [
    { label: "eBay Australia: Seller Hub", url: "https://www.ebay.com.au/sellercentre/seller-hub", checkedAt: "2026-12-22" },
    { label: "eBay Australia help: Seller Hub", url: "https://www.ebay.com.au/help/selling/selling-tools/seller-hub?id=4095", checkedAt: "2026-12-22" },
    { label: "eBay Australia: Important changes to eBay selling", url: "https://pages.ebay.com.au/about-pro-subscription", checkedAt: "2026-12-22" },
    { label: "eBay Australia: Selling fees without a Pro plan", url: "https://www.ebay.com.au/help/selling/fees-credits-invoices/selling-fees-managed-payments-sellers-without-ebay-store?id=4822", checkedAt: "2026-12-22" },
    { label: "eBay Australia: Recent selling updates", url: "https://www.ebay.com.au/sellercentre/news-offers/more-info-on-recent-selling-updates", checkedAt: "2026-12-22" },
    { label: "eBay Australia: Getting paid for items you've sold", url: "https://www.ebay.com.au/help/selling/getting-paid/getting-paid-items-youve-sold?id=4814", checkedAt: "2026-12-22" },
    { label: "eBay Australia: Selling help", url: "https://www.ebay.com.au/help/selling", checkedAt: "2026-12-22" },
    { label: "eBay Australia: Aussie Seller News, January 2026", url: "https://www.ebay.com.au/sellercentre/aussie-seller-news/january-2026", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
