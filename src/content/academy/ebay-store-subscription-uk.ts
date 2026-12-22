import type { GrowthGuide } from "@/content/growth-guides";

// Facts: eBay.co.uk Shop subscription fee page, business seller fees page and Seller Centre Shop pages, checked 22 December 2026. Break-even sums are plain arithmetic on those published prices.
export const guide: GrowthGuide = {
  slug: "ebay-store-subscription-uk",
  title: "eBay Store Subscription UK: Plans, Prices and Is It Worth It?",
  description: "eBay store subscription UK guide: Basic £27, Featured £77 and Anchor £437 compared, what each includes, break-even maths and how to choose the right Shop plan.",
  primaryKeyword: "ebay store subscription uk",
  region: "United Kingdom",
  status: "published",
  datePublished: "2027-04-29T06:00:00Z",
  dateModified: "2026-12-22",
  topic: "Fix a problem",
  readingMinutes: 15,
  lead: "On eBay UK, the old eBay Store is now called a Shop. You pay a monthly subscription and get free listings, a branded page and extra tools. The question every new business seller asks is simple: is it worth the money? Here are the three plans, what each really includes, and the break-even sums that show when a Shop pays for itself. All prices come from eBay's own pages, checked on 22 December 2026.",
  introSummary: "eBay UK has three Shop subscriptions for business sellers: Basic at £27 a month, Featured at £77 and Anchor at £437. They differ mainly in free listings. Basic includes 250 free fixed-price listings, Featured 1,500 and Anchor unlimited. eBay lists these prices excluding VAT.",
  processFlowTitle: "How to choose a Shop plan",
  processFlow: ["Count your monthly listings", "Compare plan prices", "Check what you will use", "Start small, review monthly"],
  sections: [
    {
      heading: "1. Store or Shop? A quick note on the name",
      paragraphs: [
        "On the US site, the product is called an eBay Store. On eBay UK, eBay's own pages call it a Shop. Many people still search for eBay store subscription UK, so we use both words. They mean the same paid plan.",
        "A Shop is a monthly subscription for business sellers. It gives you a branded page for your listings, a set number of free listings each month, and extra tools in Seller Hub. You do not need one to sell. eBay's fee page says subscribing is optional, and you can sell as a business without a Shop.",
        "You must be registered as an eBay seller with a valid payment method on file before you can choose a plan. The prices below exclude VAT, according to eBay's fee page.",
      ],
    },
    {
      heading: "2. The three plans and their prices",
      paragraphs: [
        "eBay UK offers three Shop levels. The page lists monthly prices only. We could not find annual prices on the pages we read, so we do not quote any.",
      ],
      table: {
        caption: "eBay UK Shop subscriptions (monthly, excluding VAT)",
        headers: ["", "Basic", "Featured", "Anchor"],
        rows: [
          ["Monthly price", "£27", "£77", "£437"],
          ["Free fixed-price listings per month", "250", "1,500", "Unlimited"],
          ["Free 7-day auction-style listings per month", "100", "600", "1,000"],
          ["Additional fixed-price listing fee", "10p", "5p", "Free"],
          ["Additional auction-style listing fee", "15p", "15p", "15p"],
          ["Subscription value stated by eBay", "£105", "£237", "£1,173"],
        ],
      },
      subsections: [
        {
          heading: "What eBay says each plan is for",
          paragraphs: [
            "eBay's Seller Centre describes Basic as suitable for a small business selling online part-time and building its brand. Featured suits sellers with a physical shop who want to grow online. Anchor is aimed at high-volume sellers with a large catalogue.",
            "Treat these as hints, not rules. The right plan depends on how many listings you create, not on how you describe your business.",
          ],
        },
      ],
    },
    {
      heading: "3. What you get on every plan",
      paragraphs: [
        "All three plans share a core set of tools, according to eBay's fee page.",
      ],
      bullets: [
        "Seller Hub Promotions.",
        "A Shopfront, with your Shop name, logo, billboard image and description.",
        "Daily Deals eligibility.",
        "Sourcing Insights.",
        "Product Research in Seller Hub, as described on eBay's Seller Centre page.",
        "Coupons and a newsletter for buyers who save your Shop as a favourite.",
      ],
      subsections: [
        {
          heading: "Shop features and limits",
          paragraphs: [
            "The Seller Centre set-up page says you can create up to 300 Shop categories. You can feature listings in up to 4 rows of 6, which is a maximum of 24 items. eBay automatically adds your Shop branding to your listings.",
          ],
        },
      ],
    },
    {
      heading: "4. What only the higher plans add",
      paragraphs: [
        "The higher plans add extras. Some are useful for the right seller. Others are just nice to have.",
      ],
      table: {
        caption: "Extras by plan, from eBay's fee page",
        headers: ["Extra", "Basic", "Featured", "Anchor"],
        rows: [
          ["European Sales Booster", "No", "Yes", "Yes"],
          ["eBay packaging voucher", "No", "Worth £10 a month", "Worth £20 a month"],
          ["Free listings in 13 countries", "No", "Yes", "Yes"],
          ["Free listings in 2 categories (fixed price only)", "No", "No", "Yes"],
          ["Customer service", "Standard", "Standard", "Invitation to eBay Concierge"],
        ],
      },
      subsections: [{ heading: "How to value the extras", paragraphs: [
        "The packaging voucher is easy to value. If you use boxes and mailers every month, a £10 voucher cuts Featured's real cost from £77 to £67. If you never use it, it is worth nothing to you. The same logic applies to every extra.",
        "eBay Concierge, offered to Anchor subscribers, needs a UK registered address and an ongoing review of seller performance. Check the current rules before you count on it.",
      ] }],
    },
    {
      heading: "5. The break-even sums",
      paragraphs: [
        "Here is the part that decides it. We compare the plans only by listing fees, because those are the figures eBay publishes. We assume a seller with no Shop pays 30p for each additional fixed-price listing, which is what eBay's fee page shows. We use fixed-price listings only, and we ignore every other benefit.",
        "A no-Shop seller pays 30p a listing. Basic costs £27, and the first 250 listings are free. So Basic beats no-Shop once you would otherwise pay more than £27. £27 divided by 30p is 90. At 90 fixed-price listings a month or more, Basic is cheaper on listing fees alone.",
        "Next, Basic against Featured. Basic charges 10p for each listing above 250. Featured costs £50 more a month and gives free listings up to 1,500. The extra £50 divided by 10p is 500. So Featured beats Basic when you list more than 750 fixed-price items a month (250 plus 500).",
        "Last, Featured against Anchor. Featured charges 5p above 1,500 listings. Anchor costs £360 more and charges nothing. £360 divided by 5p is 7,200. So Anchor wins on listing fees alone when you list more than 8,700 a month (1,500 plus 7,200). Very few sellers are near that, which tells you why most sellers do not need Anchor for listing fees. They may choose it for other reasons.",
      ],
      table: {
        caption: "Monthly listing cost, fixed-price listings only (our arithmetic)",
        headers: ["Listings per month", "No Shop (30p each)", "Basic", "Featured", "Anchor"],
        rows: [
          ["50", "£15.00", "£27.00", "£77.00", "£437.00"],
          ["90", "£27.00", "£27.00", "£77.00", "£437.00"],
          ["250", "£75.00", "£27.00", "£77.00", "£437.00"],
          ["400", "£120.00", "£42.00", "£77.00", "£437.00"],
          ["750", "£225.00", "£77.00", "£77.00", "£437.00"],
          ["1,000", "£300.00", "£102.00", "£77.00", "£437.00"],
          ["3,000", "£900.00", "£302.00", "£152.00", "£437.00"],
        ],
      },
    },
    {
      heading: "6. How to read that table",
      paragraphs: [
        "At 50 listings, no Shop is cheapest. You would pay £15 against £27 for Basic. The break-even is at 90. Below that, a Shop is a cost you do not need for listing fees.",
        "Between 90 and 750 listings, Basic is the cheapest option in our model. From 750 to about 8,700, Featured wins on listing fees. Anchor only pays off on listing fees above that.",
        "This model leaves out a lot. It does not count auction-style listings. It does not count final value fees, which eBay's fee page shows by category and does not show changing by plan. It does not count VAT on the subscription. And it does not count time. If your listings are old stock that you keep live all month, count them. If you list and sell fast, the number of new listings per month is what matters.",
        "Important: we do not say that a Shop lowers final value fees. eBay's Seller Centre page says Shop subscribers get discounted final value fees compared with non-Shop sellers, but it gives no percentages. The fee page we read does not list a different final value fee per plan. Before you count on a discount, check your own category in your fee settings or ask eBay. Do not pay for a plan because of a saving that you cannot see in writing.",
      ],
    },
    {
      heading: "7. Add VAT and see the real cost",
      paragraphs: [
        "eBay's fee page states that all the fees on it exclude VAT. So the invoice may be higher. If 20% VAT were added, a £27 plan would be £32.40, a £77 plan would be £92.40, and a £437 plan would be £524.40. We show this as a sum only. Your invoice is the final word.",
        "If you are VAT-registered, you may be able to reclaim VAT on business costs. If you are not, VAT is a true cost. Include it in your plan comparison. Our guide to eBay VAT in the UK explains how this works.",
        "Over a year, the plain monthly prices add up to £324 for Basic, £924 for Featured and £5,244 for Anchor. That is 12 times the monthly price, before VAT. Seeing the yearly number makes it easier to ask whether the plan will earn it back.",
      ],
    },
    {
      heading: "8. Which plan fits which seller",
      paragraphs: [
        "These are examples, not rules. The numbers come from the break-even table above.",
      ],
      subsections: [
        {
          heading: "The tiny part-time business",
          paragraphs: [
            "You list 30 or 40 items a month. No Shop costs £9 to £12 on listing fees. A Basic Shop at £27 would cost more. A Shop makes sense only if you want the branded page or the tools. Many new sellers wait.",
          ],
        },
        {
          heading: "The steady small business",
          paragraphs: [
            "You list 200 to 500 items a month. Basic saves a lot. At 400 listings, no Shop costs £120 and Basic costs £42 on our assumptions. This is the group that usually benefits most from the cheapest plan.",
          ],
        },
        {
          heading: "The growing business with big stock",
          paragraphs: [
            "You list close to 750 or more. Featured begins to beat Basic on listing fees. You may also like the packaging voucher and the extra markets if you sell to EU buyers.",
          ],
        },
        {
          heading: "The very large catalogue",
          paragraphs: [
            "You have thousands of live listings, perhaps from a supplier feed. Anchor is for you only if the free listings, the two free categories and the service benefits justify £437 a month. Count it carefully. Our dropshipping profit calculator can help you see profit per sale on each product.",
          ],
        },
        {
          heading: "The auction seller",
          paragraphs: [
            "Look at the auction rows. Basic gives 100 free 7-day auction-style listings, Featured 600 and Anchor 1,000. Extra auction-style listings cost 15p on every plan, against 30p with no Shop. If you run many auctions, compare using the auction figures, not the fixed-price ones.",
          ],
        },
      ],
    },
    {
      heading: "9. How to set up your Shop",
      paragraphs: [
        "eBay's Seller Centre lists the steps. This is the short version.",
      ],
      bullets: [
        "Register as an eBay seller and add a valid payment method.",
        "Choose Basic, Featured or Anchor.",
        "Name your Shop. Pick a name that says what you sell and helps search engines find it.",
        "Add a logo and a billboard image.",
        "Write a description of your brand and what you sell. You can add a video.",
        "Set up your Shop categories. You can have up to 300.",
        "Pick featured listings, up to 24 items.",
        "Check that eBay shows your branding on your listings.",
      ],
    },
    {
      heading: "10. Billing, upgrading and cancelling",
      paragraphs: [
        "eBay's fee page says you are charged every month until you cancel. The page does not explain what happens when you change level or cancel. It points to the Shops terms and conditions. We could not read a page that explained the timing, so please read the terms before you change plans.",
        "A sensible habit helps. Put a reminder in your calendar on the 25th of each month. Check your listing count for the month. Ask whether the plan earned its cost. If not, change it before the next bill.",
        "Also check what is lost on a downgrade. If you use Shop categories, promotions or other tools, check whether they remain on the lower plan before you switch.",
      ],
    },
    {
      heading: "11. Do you need to be a business seller?",
      paragraphs: [
        "eBay's UK business account page says a private account suits casual selling, such as clearing out things you no longer want. A business account is for selling in large quantities, selling items you made or bought to resell, or running a business outside eBay. Business sellers must follow eBay's business seller policies.",
        "Private sellers on eBay UK have a different fee system. eBay says that from 1 October 2024, it is free for UK-based private sellers to sell in most categories, with up to 300 free listings a month and 35p for each listing after that. Fees are different if you are not registered as a business, so check your account type before you compare Shop prices.",
        "One related fact: if a private seller changes to a business account, existing listings that sell after the change are subject to the business fees.",
      ],
    },
    {
      heading: "12. Reasons to take a Shop that are not about listing fees",
      paragraphs: [
        "Listing fees are only part of the story. eBay's Seller Centre lists other reasons to subscribe. They are real, but you should only count what you will use.",
        "A Shop brings all your listings into one branded place. Buyers who like you can save your Shop as a favourite and subscribe to your newsletter. You can send coupons. If you sell the same kind of item again and again, this can help you win repeat buyers. If you sell one-off items, it helps much less.",
        "A Shop also gives you promotions tools in Seller Hub, and Product Research. We cover how to research sold items in our guide to finding eBay sold items. If you already do that research well, this benefit adds little. If you do not, the tool may save you time.",
        "Be honest about time. A Shop with 300 categories and featured rows needs setup. If you have 40 listings and a full-time job, the branded page may not be the best use of your week.",
        "Last, remember eBay does not promise more sales just because you subscribe. We could not find any eBay page that says a higher plan ranks your listings higher, and we do not claim it. Better photos, titles and prices do more than a bigger plan.",
      ],
    },
    {
      heading: "13. A worked example: Priya sells 400 items a month",
      paragraphs: [
        "Priya is an invented seller, used here to show the steps. She sells home goods as a UK business. She creates about 400 fixed-price listings a month. She does not run auctions. She has no Shop.",
        "With no Shop, additional fixed-price listings cost 30p. At 400 listings that is £120 a month. Over a year it is £1,440.",
        "With Basic, she pays £27, gets 250 free, and pays 10p for the other 150. That is £15. The total is £42 a month, or £504 a year. The saving on listing fees is £78 a month, or £936 a year.",
        "With Featured, she pays £77 and no extra listing fees. That is £924 a year. It costs £35 more each month than Basic. She would need a good reason, such as the packaging voucher worth £10 a month. Even then the net extra cost is £25 a month.",
        "Her choice is Basic. She adds a reminder to check again if her monthly listings reach about 750. This is the point where our sums show Featured beating Basic on listing fees.",
        "If Priya's listing count falls to 60 in a quiet season, Basic still costs £27 against £18 with no Shop. Here she would decide whether to cancel for those months. Remember that eBay's pages describe cancellations through the Shops terms and conditions, so she would read them first.",
        "Use the break-even calculator on the price of each item she lists to see how much of a sale each fee takes. That tells her whether the Shop's savings are big or small compared with the profit she makes.",
      ],
    },
    {
      heading: "14. Mistakes to avoid",
      paragraphs: [
        "These are easy errors. Most come from not doing the sum.",
      ],
      bullets: [
        "Paying for Featured when you list under 750 items a month and do not use the extras.",
        "Treating eBay's stated subscription value as cash you will save. It is only the value of the allowances if you use them fully.",
        "Forgetting that prices exclude VAT.",
        "Counting a final value fee discount that you have not seen in writing for your category.",
        "Counting your total live listings when what matters is how many additional listings you create each month. Check your own fee statement to see how eBay counts them.",
        "Buying Anchor for a vague feeling of status.",
        "Not reviewing the plan after three months.",
        "Forgetting to cancel when your listing volume drops.",
      ],
    },
    {
      heading: "15. A simple 5-step way to decide",
      paragraphs: [
        "Follow these steps. It takes about ten minutes.",
      ],
      bullets: [
        "Step 1: Count how many fixed-price listings you created in the last month.",
        "Step 2: Find that number on the break-even table above.",
        "Step 3: Pick the cheapest plan for that number. If it is no Shop, stop here.",
        "Step 4: Ask whether you would use at least one extra: the Shopfront, promotions, the packaging voucher or EU listing benefits.",
        "Step 5: Start with the lowest plan that works. Review after one month, and again after three.",
      ],
    },
    {
      heading: "16. Questions to ask before you upgrade or downgrade",
      paragraphs: [
        "Change plans on facts, not on mood. Before you click, ask yourself these questions. Write the answers down so you can check them later.",
        "How many additional fixed-price listings did I create in each of the last three months? One busy month can fool you. Use the average, but also look at the busiest month.",
        "How many of those listings were old stock I could have ended, and how many were new items I really needed to list? If many were old, you may be paying to keep dead listings alive.",
        "Do I use the extras? List the ones you used in the last 90 days. If the list is empty, you are paying only for the free listings, so compare plans only on listing fees.",
        "Is my VAT position clear? If you are VAT-registered, check what you can reclaim. If you are not, add 20% to the plan price in your sums, as a safe test, then check your invoice.",
        "What will I do if sales slow down? A plan is a monthly cost. If you sell seasonal items, check the plan in the quiet months too.",
        "Have I read the Shops terms and conditions for changing level or cancelling? eBay's fee page points there for the details.",
        "If you can answer all seven, you are ready to decide. If you cannot, stay on your current plan one more month and track your numbers. The cost of waiting a month is small. The cost of the wrong plan for a year is not.",
      ],
    },
    {
      heading: "17. Frequently asked questions",
      paragraphs: [
        "How much is an eBay Shop subscription in the UK? eBay lists Basic at £27 a month, Featured at £77 and Anchor at £437, all excluding VAT.",
        "Is it an eBay Store or an eBay Shop? On eBay UK, eBay's pages call it a Shop. It is the same kind of paid subscription as an eBay Store on other sites.",
        "How many free listings do I get? Basic includes 250 fixed-price and 100 auction-style listings a month. Featured includes 1,500 and 600. Anchor includes unlimited fixed-price and 1,000 auction-style listings.",
        "Do I need a Shop to sell as a business? No. eBay's fee page says subscribing is optional, and you can sell as a business without a Shop.",
        "Does a Shop lower my final value fee? eBay's Seller Centre says subscribers get discounted final value fees but gives no figure. The fee page we read does not list a separate rate per plan. Check your own category before you rely on it.",
        "When does Basic pay for itself? On listing fees alone, at about 90 fixed-price listings a month, if you would otherwise pay 30p for each one. This is our arithmetic using eBay's published prices.",
        "Can private sellers get a Shop? eBay's pages we read do not say. Check your account type and the Shop terms first.",
        "Is the price shown with VAT? No. eBay's fee page says all fees on it exclude VAT, so check your invoice for the final amount.",
      ],
    },
  ],
  tools: [
    { label: "eBay fee calculator", href: "/free-tools/ebay-fee-calculator" },
    { label: "Break-even calculator", href: "/free-tools/ebay-break-even-calculator" },
    { label: "eBay dropshipping profit calculator", href: "/free-tools/ebay-dropshipping-profit-calculator" },
    { label: "Profit calculator", href: "/free-tools/profit-margin-calculator" },
  ],
  sources: [
    { label: "eBay UK: Shop subscription fees", url: "https://www.ebay.co.uk/help/selling/fees-credits-invoices/store-subscription-fees?id=4809", checkedAt: "2026-12-22" },
    { label: "eBay UK: Fees for business sellers", url: "https://www.ebay.co.uk/help/selling/fees-credits-invoices/selling-fees?id=4809", checkedAt: "2026-12-22" },
    { label: "eBay UK Seller Centre: All about Shops", url: "https://www.ebay.co.uk/sellercentre/grow-your-sales/ebay-shops/all-about-shops", checkedAt: "2026-12-22" },
    { label: "eBay UK Seller Centre: Set up your Shop", url: "https://www.ebay.co.uk/sellercentre/selling/how-to-sell/set-up-your-shop", checkedAt: "2026-12-22" },
    { label: "eBay UK Seller Centre: Business accounts", url: "https://www.ebay.co.uk/sellercentre/selling/create-ebay-business-account", checkedAt: "2026-12-22" },
    { label: "eBay UK: Sell on eBay (private sellers)", url: "https://ebay.co.uk/sl/sell", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
