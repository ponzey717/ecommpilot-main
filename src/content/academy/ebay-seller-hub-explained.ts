import type { GrowthGuide } from "@/content/growth-guides";

// Facts: eBay.com Seller Center and Product Research pages, eBay.co.uk and eBay.com.au Seller Hub help pages, seller standards, selling limits and payout pages, checked 22 December 2026.
// eBay changes tab names and plans often, so this guide names where each tool sits and tells you to confirm in your own account.
export const guide: GrowthGuide = {
  slug: "ebay-seller-hub-explained",
  title: "eBay Seller Hub Explained: Every Tab and What It Does",
  description: "A plain guide to eBay Seller Hub: how to open it, what each tab does, which tools matter for new sellers and dropshippers, and a weekly routine you can copy.",
  primaryKeyword: "ebay seller hub",
  region: "US, UK and Australia",
  status: "published",
  datePublished: "2027-04-19T06:00:00Z",
  dateModified: "2026-12-22",
  topic: "Fix a problem",
  readingMinutes: 17,
  lead: "eBay Seller Hub is the free dashboard where you manage your whole eBay business. It brings your listings, orders, ads, sales reports, seller level and payouts into one place. This guide shows each tab, what to use it for, and a simple weekly routine so you can run your store without guessing.",
  introSummary: "eBay Seller Hub is eBay's central, free dashboard for managing selling. Its tabs cover Overview, Orders, Listings, Marketing, Advertising, Performance, Payments, Research and Reports, with a Store tab for subscribers. You use it to list items, ship orders, track sales and costs, check your seller level, see payouts and research products.",
  processFlowTitle: "How to use Seller Hub each week",
  processFlow: ["Check Overview", "Ship orders", "Review listings", "Check Performance", "Check Payments", "Research next products"],
  sections: [
    {
      heading: "1. What Seller Hub is",
      paragraphs: [
        "Seller Hub is eBay's central place for running a selling business. eBay describes it as bringing all your selling tools together for listings, orders, marketing, performance and payments. The UK and Australian help pages say it is free to use.",
        "Before Seller Hub, sellers had to hunt through many pages. Now most daily jobs live in one dashboard. You can print a label, answer a return, check your seller level and see your next payout without leaving it.",
        "For a new seller or dropshipper, Seller Hub does three jobs. It helps you do the work: list, ship, refund. It helps you watch the numbers: sales, costs, traffic and seller level. And it helps you decide what to do next: research, ads and pricing.",
        "This guide describes the US site first, then notes where the UK and Australian pages differ. eBay renames tabs and moves tools often. Treat our tab names as a map, and confirm them in your own account.",
      ],
    },
    {
      heading: "2. How to open Seller Hub",
      paragraphs: [
        "On eBay.com, Seller Hub opens at ebay.com/sh. On eBay.co.uk, the address is ebay.co.uk/sh/ovw. Sign in with your normal eBay username and password.",
        "The UK and Australian help pages both say you need to have made at least one sale to use Seller Hub. If you cannot see it, check that you have a sale on your account and that you are signed in to the right eBay site. The US page we read does not state that rule, so check your own account.",
        "Seller Hub is tied to your account and your eBay site. If you sell on eBay.com and eBay.co.uk, each site has its own Seller Hub.",
        "If you have a team, eBay says team members can use Product Research through delegated access. Ask eBay or check your account settings for how to give access to staff safely.",
      ],
    },
    {
      heading: "3. Every Seller Hub tab at a glance",
      paragraphs: [
        "Here is the full map. The US page lists Overview, Orders, Listings, Marketing, Advertising, Store, Performance, Payments, Research and Reports. The UK page calls the store tab Shop. The Australian page adds a Subscriptions tab and marks Research and Reports as Pro-only.",
      ],
      table: {
        caption: "Seller Hub tabs and their main jobs (from eBay's help pages)",
        headers: ["Tab", "What you do there", "Notes"],
        rows: [
          ["Overview", "See recent sales, orders to ship, traffic and updates; see Monthly limits", "Your daily starting point"],
          ["Orders", "Print labels, upload tracking, handle returns and buyer requests, review past orders", "Where most daily work happens"],
          ["Listings", "Create and revise listings one by one or in bulk; use templates; see active, draft and ended items", "Drafts are deleted 75 days after the last update"],
          ["Marketing", "Coupons, sale events, buyer groups", "On the UK site, for business sellers with a Shop subscription"],
          ["Advertising", "Create and manage ad campaigns", "Promoted Listings and similar tools"],
          ["Store or Shop", "Discounts, newsletters and storefront tools", "For subscribers only"],
          ["Performance", "Sales, selling costs, traffic and seller level", "Where you check your standing"],
          ["Payments", "Sales transactions, payouts, reports, tax information, payout settings", "Where you see holds and payout dates"],
          ["Research", "Product Research and Sourcing Insights", "Pro-only on the Australian site"],
          ["Reports", "Upload files for listings and orders; download reports", "CSV or XLSX; Pro-only on the Australian site"],
        ],
      },
      figure: { src: "/images/guides/ebay-seller-hub-menus.png", alt: "The Seller Hub menu bar on eBay Australia with the Orders, Listings, Payments and Research menus open", caption: "The Seller Hub menu bar on eBay Australia, with the Orders, Listings, Payments and Research menus open. Our own screenshot, December 2026. Your menus may differ by country and account." },
    },
    {
      heading: "4. Overview: your daily starting point",
      paragraphs: [
        "The Overview tab gives a summary of tasks, orders, listings and feedback, with frequently used actions. The US page says it shows recent sales, orders awaiting shipment and 30-day traffic.",
        "Scroll down and you will find the Monthly limits section. eBay's selling limits page says to look there to see how much you can still list this month. Our selling limits guide explains how those caps work.",
        "Make Overview the first page you open each day. Look for three things. First, orders that need shipping. Second, any message or alert from eBay. Third, how close you are to your monthly limit.",
        "If something needs action, do it now. A late shipment or an unanswered message is a small problem today and a defect next month.",
      ],
    },
    {
      heading: "5. Orders: where daily work happens",
      paragraphs: [
        "The Orders tab is the busiest part of Seller Hub. You can print shipping labels, upload tracking, handle returns and buyer requests, and review past orders. The UK and Australian pages add that you can set return rules there.",
        "Tracking is the key task for any seller. For Top Rated status on eBay.com, eBay asks for tracking uploaded within your handling time and validated by the carrier on at least 95% of transactions to US buyers. The Selling practices policy also forbids uploading tracking that is invalid or not tied to the transaction. Do it right the first time.",
        "Returns and buyer requests also live here. Answer them quickly. A case closed without seller resolution counts against you, and eBay allows only a small number of them before it hurts your seller level.",
        "On the UK page, the Orders tab also offers an orders download report as a CSV file. It includes the Manage Orders data and extra fields such as the tax eBay collected and remitted per transaction. That report is useful for your bookkeeping. On the Australian page, the orders report is described as Pro-only.",
      ],
      bullets: [
        "Print labels and upload tracking the same day.",
        "Check for open returns and buyer requests every day.",
        "Use the orders download report for your records, if your plan includes it.",
        "Never upload a tracking number just to hide a late order.",
      ],
    },
    {
      heading: "6. Listings: create, revise and fix",
      paragraphs: [
        "In the Listings tab you create or revise listings one by one or in bulk. You can use templates, and you can see active, draft and unsold or ended items. The UK and Australian pages add business policies, which hold your shipping, payment and return settings so you do not retype them. On the Australian page, bulk work is a Pro feature.",
        "One number is worth knowing. The US page says drafts expire and are deleted automatically 75 days after their last update. If you edit a draft, the clock starts again. Do not leave important drafts untouched for weeks.",
        "Use the Listings tab for a monthly clean-up. Find listings with no views and no sales. Improve their titles, photos and prices, or end them. Remember that active and sold listings count toward your monthly limit, so dead listings waste room.",
        "For dropshippers, the Listings tab is also where you fix stock problems. If a supplier item goes out of stock, end or pause the listing right away. A cancellation after a sale is a defect.",
      ],
    },
    {
      heading: "7. Marketing, Advertising and Store",
      paragraphs: [
        "These tabs help you attract buyers. They are not required. Learn the basics, and use them when your listings are ready.",
      ],
      subsections: [
        {
          heading: "Marketing",
          paragraphs: [
            "The US page says Marketing lets you send coupons and sale events and create buyer groups. On the UK page, Marketing is described as exclusive to business sellers with an eBay Shop subscription. On the Australian page, Pro Basic, Featured or Anchor plan holders also get tools like volume pricing, coupons and sales events. Check what your own plan includes.",
          ],
        },
        {
          heading: "Advertising",
          paragraphs: [
            "The Advertising tab is where you create and manage ad campaigns. The US page mentions choosing a Priority or General strategy, with recommendations and metrics. Ads cost money, so count the cost before you switch them on. Use the promoted listings calculator to see how an ad rate changes your profit per sale.",
            "Also note that sellers who are Below Standard are blocked from Promoted Listings after an evaluation, so keep your performance healthy.",
          ],
        },
        {
          heading: "Store or Shop",
          paragraphs: [
            "The Store tab holds discounts, newsletters and storefront tools for subscribers only. If you have no subscription, you can ignore it for now. Compare the cost of a subscription with what you would really use before you pay.",
          ],
        },
      ],
    },
    {
      heading: "8. Performance: your report card",
      paragraphs: [
        "The Performance tab covers sales, selling costs, buyer traffic and seller level standards. The UK and Australian pages add that you can see selling costs as a percentage of sales, plus traffic sources, with drill-down charts.",
        "The UK page describes the Sales report: you choose a period, such as today, this week, this month or this quarter, and compare it with a previous period, month over month or year over year. Reports break down item sales and postage, show the share from Promoted Listings, and split selling costs into eBay fees and postage labels. The Australian page lists periods such as the last 31 days, this month, last month, this quarter or a custom period.",
        "This is the page that tells the truth about your business. A high sales number can hide a high cost. Look at selling costs as a share of sales every month. If that share rises, your profit is shrinking.",
      ],
      subsections: [
        {
          heading: "Your seller level",
          paragraphs: [
            "eBay shows your seller level in the performance area. The levels are Top Rated, Above Standard and Below Standard. eBay checks on the 20th of each month. The Seller Dashboard shows your current level and the level you would get if eBay checked today.",
            "Open it weekly. If a number looks bad, fix the cause before the 20th. Our Top Rated Seller guide lists the numbers eBay uses.",
          ],
        },
        {
          heading: "A simple monthly cost check",
          paragraphs: [
            "Take your sales for the month. Take your total selling costs, which means fees, postage labels and ads. Divide costs by sales. This is your selling cost share. Compare it month to month. We use plain arithmetic: if you sold $2,000 and your selling costs were $400, your share is 20%. Those numbers are an illustration, not eBay data.",
          ],
        },
      ],
    },
    {
      heading: "9. Payments: payouts, holds and settings",
      paragraphs: [
        "The Payments tab lists sales transactions, payouts, reports, tax information and payout settings. On eBay.com, held funds show as On hold, with release dates and progress toward faster funds for new private sellers. The UK page says you can see past payouts, the date of your next payout and any funds on hold.",
        "Use it to check each payout against your orders. If a payout looks late, look for a hold first. Our payout guide explains the schedules, the hold types and the steps to fix a late payout.",
        "Payout settings are also here. On eBay.com, the default schedule is daily. You can switch to weekly, biweekly or monthly. On weekly, biweekly or monthly schedules, you can ask for an on-demand withdrawal.",
      ],
    },
    {
      heading: "10. Research: Product Research and Sourcing Insights",
      paragraphs: [
        "Research is the tab that dropshippers should know best. eBay's Product Research page says all sellers can use the insights, and that Sellers with access to Seller Hub can use Product Research. It also works in eBay's mobile apps.",
        "According to eBay, you can search any period within the last 3 years. The metrics include sales trends, average sold price, sold price range, average shipping cost, the number of listings offering free shipping, sell-through rate for items sold 90 days ago or less, the number of sellers who sold the item, and the selling format. Results show the actual sold price, including sales where a Best Offer was accepted.",
        "You can filter by date range, MPN, UPC, ePID, EAN or ISBN, sale price range, listing format, item condition, buyer and seller locations, eBay marketplace and category.",
        "eBay also says Product Research covers up to 3 years, while completed listings cover only the previous 90 days, and that Product Research matches searches more strictly. Use both, and write down which view you used.",
        "Sourcing Insights is a separate tool. eBay says it is free for business sellers with a Basic Store subscription or higher. It shows sold single-stock listings, so you can see what is in or out of stock, and it lets you research categories with high demand and low inventory. On the Australian site, the Research tab is Pro-only.",
        "Product Research tells you about the past. It does not tell you whether you will sell the same item. Always combine it with a profit calculation. Our sold-items guide shows how to build a clean evidence trail.",
      ],
      bullets: [
        "Search the exact item, not a broad family.",
        "Check the marketplace filter matches the site where you sell.",
        "Write down the period, filters and date you searched.",
        "Compare the sold price range with your costs before you commit.",
      ],
    },
    {
      heading: "11. Reports: data for bigger sellers",
      paragraphs: [
        "The Reports tab gives you file uploads for listings and orders, and downloadable and automated reports. The UK page says these are CSV or XLSX files, aimed at high-volume sellers. On the Australian page, Reports are Pro-only.",
        "A new seller does not need Reports at once. It becomes useful when you have many listings and want to update them in bulk, or when your accountant needs clean data. Start by learning the Orders report and the Sales report.",
        "Be careful with bulk uploads. A mistake in a file can change hundreds of listings at once. Test with a few rows first, and keep a copy of the original file.",
      ],
    },
    {
      heading: "12. UK and Australia: what is different",
      paragraphs: [
        "The tabs are alike across sites, but the access rules and plan names differ. Use this table to see the main differences from the pages we read.",
      ],
      table: {
        caption: "Seller Hub differences by eBay site (from eBay's help pages)",
        headers: ["Item", "eBay.com", "eBay.co.uk", "eBay.com.au"],
        rows: [
          ["Cost", "Page does not state a cost", "Free", "Free to use"],
          ["Access rule", "Not stated on the page we read", "At least one sale needed", "At least one sale needed"],
          ["Store tab name", "Store", "Shop", "Subscriptions"],
          ["Marketing tools", "Coupons, sale events, buyer groups", "Business sellers with a Shop subscription", "Pro Basic, Featured or Anchor plan holders get extra tools"],
          ["Research and Reports", "Listed as tabs", "Listed as tabs", "Pro-only"],
          ["Bulk listing work", "Listed under Listings", "Listed under Listings", "A Pro feature"],
        ],
      },
    },
    {
      heading: "13. A weekly Seller Hub routine",
      paragraphs: [
        "A good routine takes 30 to 45 minutes a week once you are used to it. Use this schedule, and adapt it to your volume.",
      ],
      subsections: [
        {
          heading: "Every day (10 minutes)",
          paragraphs: [
            "Open Overview. Ship orders and upload tracking. Answer messages, returns and buyer requests. Fix anything eBay has flagged.",
          ],
        },
        {
          heading: "Once a week (30 minutes)",
          paragraphs: [
            "Check Performance for your seller level and projected level. Check Payments for payouts and holds. Review Listings for stock problems and for items with no views. Check Monthly limits on the Overview tab. Write down one thing to improve next week.",
          ],
        },
        {
          heading: "Once a month (60 minutes)",
          paragraphs: [
            "Run your sales and selling costs report. Compute your cost share. Review ad results and decide what to keep. Use Research to look for two or three new products. Check the numbers before the 20th, the day eBay evaluates sellers.",
          ],
        },
      ],
    },
    {
      heading: "14. A dropshipper's workflow in Seller Hub",
      paragraphs: [
        "If you dropship, Seller Hub is your control room. Here is a simple flow that follows the tabs.",
        "Research: find an item with real sold results and a price range you can beat. Listings: create a listing with your own photos and honest handling time. Orders: when a sale arrives, order from your supplier and upload valid tracking inside your handling time. Performance: check defects and late shipments weekly. Payments: confirm the payout and watch for holds.",
        "The risk points are stock, time and tracking. Seller Hub cannot see your supplier's stock, so you must check it. It will not stop you from setting a handling time you cannot meet. And it will not warn you before a defect. So build your own checks around it.",
        "Use the dropshipping profit calculator before you list, so you know your profit after eBay fees, supplier cost, ads and returns.",
      ],
    },
    {
      heading: "15. Common mistakes",
      paragraphs: [
        "These mistakes cost new sellers time and money.",
      ],
      bullets: [
        "Opening Seller Hub only when something goes wrong.",
        "Ignoring the Monthly limits section until listings are ended.",
        "Leaving drafts untouched for more than 75 days.",
        "Judging success by sales alone, without looking at selling costs.",
        "Turning on ads before checking profit per order.",
        "Trusting a single Product Research view without recording the filters.",
        "Paying for a Store or Pro plan before you need its tools.",
        "Using a bulk upload without testing a few rows first.",
      ],
    },
    {
      heading: "16. Day-one setup checklist",
      paragraphs: [
        "Spend your first hour in Seller Hub on setup. It saves hours later. Work through this list in order.",
      ],
      bullets: [
        "Confirm your account details, your payout method and your payout schedule in the Payments tab.",
        "Open Overview and write down your Monthly limits.",
        "Create business policies for shipping, payment and returns, so every listing uses the same honest settings. Check the Listings tab for where they sit on your site.",
        "Set a handling time you can meet on your worst day.",
        "Open the Seller Dashboard and note your starting seller level.",
        "Try Product Research with one item you know well, to learn the filters.",
        "Set a weekly reminder for your Seller Hub routine.",
      ],
    },
    {
      heading: "17. A worked example: reading one month in Seller Hub",
      paragraphs: [
        "This example uses made-up numbers to show the method. They are not eBay data. We use the eBay.com rate for most categories: 13.6% of the total sale amount plus $0.40 per order for orders above $10. We assume free shipping, no ads and no buyer tax.",
        "Imagine a seller who sold 40 orders at $40 each, so sales were $1,600. The fees on one order are $5.44 plus $0.40, which is $5.84. For 40 orders the fees are $233.60. Supplier cost is $22 an order, which is $880. Profit is $1,600 - $233.60 - $880 = $486.40, or $12.16 an order.",
        "Now look at what Seller Hub shows. The Performance tab shows sales of $1,600 and selling costs. Selling costs here are eBay fees only, $233.60, which is 14.6% of sales. Supplier cost does not appear in Seller Hub, so your profit is not shown there. You must add your supplier costs yourself. That is the main reason to use a profit calculator next to Seller Hub.",
      ],
      table: {
        caption: "Example month: what Seller Hub shows and what you add yourself (made-up numbers)",
        headers: ["Line", "Amount", "Where it comes from"],
        rows: [
          ["Sales (40 orders at $40)", "$1,600.00", "Seller Hub, Performance"],
          ["eBay fees (40 at $5.84)", "$233.60", "Seller Hub, Performance"],
          ["Supplier cost (40 at $22)", "$880.00", "Your own records"],
          ["Profit before ads and returns", "$486.40", "Your calculation"],
        ],
      },
      subsections: [
        {
          heading: "What to do with this",
          paragraphs: [
            "Each month, keep a simple sheet with three columns: what Seller Hub says, what you paid your suppliers, and your profit. If eBay costs go up as a share of sales, or if supplier costs rise, you will see it quickly.",
            "Check your own figures against the eBay fee schedule for your category and site. Rates differ.",
          ],
        },
      ],
    },
    {
      heading: "18. Frequently asked questions",
      paragraphs: [
        "What is eBay Seller Hub? Seller Hub is eBay's central, free dashboard for managing selling. It brings together listings, orders, marketing, advertising, performance, payments, research and reports so you can run your business from one place.",
        "How do I open eBay Seller Hub? On eBay.com, go to ebay.com/sh and sign in. On eBay.co.uk, go to ebay.co.uk/sh/ovw. The UK and Australian pages say you need at least one sale to use it.",
        "Is eBay Seller Hub free? The UK and Australian help pages say Seller Hub is free to use. Some tools inside it depend on a plan or subscription, such as Store tools and, on the Australian site, Research and Reports for Pro sellers.",
        "Where do I find my selling limit in Seller Hub? Open the Overview tab and scroll to the Monthly limits section. eBay messages you when you get close to the limit, and you can request an increase.",
        "Where can I see my seller level in Seller Hub? Open the Performance area and the Seller Dashboard. It shows your current level and the level you would get if eBay evaluated you that day. eBay evaluates sellers on the 20th of each month.",
        "Can I do product research in Seller Hub? Yes. The Research tab includes Product Research and Sourcing Insights. Product Research can cover up to 3 years of sales data and shows sold prices, including accepted Best Offers. Sourcing Insights is free for business sellers with a Basic Store subscription or higher.",
        "Where do I see my payouts in Seller Hub? Use the Payments tab. It shows sales transactions, payouts, payout settings, holds and release dates. On eBay.com, the default payout schedule is daily.",
        "Why can't I see some Seller Hub tabs? Some tabs depend on your site, plan or account type. The Store or Shop tab is for subscribers. On the Australian site, Research and Reports are Pro-only, and on the UK site, Marketing is for business sellers with a Shop subscription.",
      ],
    },
  ],
  tools: [
    { label: "eBay fee calculator", href: "/free-tools/ebay-fee-calculator" },
    { label: "eBay dropshipping profit calculator", href: "/free-tools/ebay-dropshipping-profit-calculator" },
    { label: "eBay profit calculator", href: "/free-tools/profit-margin-calculator" },
    { label: "eBay break-even calculator", href: "/free-tools/ebay-break-even-calculator" },
  ],
  sources: [
    { label: "Seller Hub, Seller Center (eBay.com)", url: "https://www.ebay.com/sellercenter/selling/how-to-sell/seller-hub", checkedAt: "2026-12-22" },
    { label: "Seller Hub (eBay.co.uk)", url: "https://www.ebay.co.uk/help/selling/selling-tools/seller-hub?id=4095", checkedAt: "2026-12-22" },
    { label: "Seller Hub (eBay.com.au)", url: "https://www.ebay.com.au/help/selling/ebay-tools/listing-tool?id=4095", checkedAt: "2026-12-22" },
    { label: "Product Research (eBay.com)", url: "https://www.ebay.com/help/selling/selling-tools/product-research?id=4853", checkedAt: "2026-12-22" },
    { label: "Selling limits (eBay.com)", url: "https://www.ebay.com/help/selling/listings/selling-limits?id=4107", checkedAt: "2026-12-22" },
    { label: "Seller levels and performance standards (eBay.com)", url: "https://www.ebay.com/help/selling/selling-seller-performance/seller-performance-standards?id=4347", checkedAt: "2026-12-22" },
    { label: "Getting paid for items you've sold (eBay.com)", url: "https://www.ebay.com/help/selling/getting-paid/payouts-work-managed-payments-sellers?id=4814", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
