import type { GrowthGuide } from "@/content/growth-guides";

// Fee figures: eBay.com.au selling fees (no Pro), eBay Pro selling fees, Pro store fees and free-selling pages, checked 22 December 2026. All examples are plain arithmetic computed by script. Amounts are AUD and include GST, as eBay shows them.
export const guide: GrowthGuide = {
  slug: "ebay-fees-australia",
  title: "eBay Fees Australia: Free Selling, Pro Fees and GST",
  description: "eBay fees Australia explained: who sells free, when you move to Pro, what GST adds, and worked examples of fees on each sale, so you know what you keep.",
  primaryKeyword: "ebay fees australia",
  region: "Australia",
  status: "published",
  datePublished: "2026-12-23T00:00:00Z",
  dateModified: "2026-12-22",
  topic: "Fees",
  readingMinutes: 16,
  lead: "eBay Australia now has two very different fee paths. Eligible Australian sellers without a Pro plan pay no final value fee on their sales. Sellers on a Pro plan pay a percentage and a fixed fee. This guide explains who gets which path, what extra fees still apply, how GST fits in and how to work out what you keep.",
  introSummary: "On eBay Australia, eligible sellers without a Pro plan pay no final value fee on sales of up to AU$25,000 in 12 months. Above that, or on a Pro plan, you pay a percentage of the total sale plus a fixed fee per order. All fees on eBay's page include 10% GST.",
  processFlowTitle: "How to work out your eBay Australia fees",
  processFlow: ["Check if you qualify for free selling", "Check your 12-month sales", "Pick your fee path", "Add extra fees", "Work out what you keep"],
  sections: [
    {
      heading: "1. The short answer: two fee paths",
      paragraphs: [
        "eBay Australia has changed how it charges sellers. If you sell from an Australian registration address and you do not have an eBay Pro plan, you can sell with no final value fee on eligible sales, as long as your sales stay at or under AU$25,000 over the past 12 months. eBay calls this free selling.",
        "If your sales go over AU$25,000, or if you choose a Pro plan, you move to Pro fees. Pro sellers pay a transaction fee. It has two parts: a percentage of the total sale and a fixed fee per order. The percentage depends on your plan and on your category.",
        "Sellers who live outside Australia have their own fee table. It uses a flat fee of AU$0.30 per order plus a percentage. We cover it in section 11.",
        "Both paths also have extra fees. These include optional upgrades, the international sales fee, performance surcharges and dispute fees. Many sellers forget these when they work out profit.",
        "All fee amounts on eBay's Australian pages include GST. We show them the same way in this guide, and we use AU$ for every amount.",
      ],
    },
    {
      heading: "2. Who qualifies for free selling",
      paragraphs: [
        "eBay's help page sets out the rules for free selling. You qualify when all of these are true.",
      ],
      bullets: [
        "Your seller registration address is in Australia.",
        "You do not have an eBay Pro plan.",
        "Your total sales over the past 12 months are AU$25,000 or less.",
      ],
      subsections: [
        {
          heading: "How eBay counts the AU$25,000",
          paragraphs: [
            "eBay says it totals your sales monthly, across all eBay sites, over the previous 12 full calendar months. The total includes item price, postage and tax. So the AU$25,000 is not just item value. A seller who charges postage reaches the limit sooner.",
            "To give you a feel for the size, AU$25,000 spread evenly over 12 months is about AU$2,083 a month. If you sell more than that on average, watch the limit.",
          ],
        },
        {
          heading: "Other conditions",
          paragraphs: [
            "eBay says you will generally need to use eBay's prepaid shipping label. It also says that from 12 November 2026 you need an eBay balance account to receive your proceeds. Read the live page for the full wording, because it is the final word on what counts as eligible.",
            "eBay's free selling page says free selling applies to sales to buyers in Australia. Sales to buyers outside Australia carry a separate fee, covered in section 9.",
          ],
        },
        {
          heading: "Who is left out",
          paragraphs: [
            "Free selling does not cover sellers with a registration address outside Australia, sellers on a Pro plan, vehicle sales or eBay Live selling. Vehicles and eBay Live have their own fees. eBay's page does not say how it treats sales to businesses, so check with eBay if that matters to you.",
          ],
        },
      ],
    },
    {
      heading: "3. What happens when you pass AU$25,000",
      paragraphs: [
        "If your 12-month sales go over AU$25,000 and you do not have a Pro plan, eBay tells you on the 20th of the month. From the 1st of the following month it moves you to Pro Starter. Pro Starter has no monthly cost, but you pay transaction fees when items sell.",
        "If you are at AU$25,000 or less on a Pro plan, eBay says you can cancel and move to free selling. This takes effect on the 1st of the following month. You pay transaction fees until then if items sell.",
        "This matters for planning. A seller near the limit should know what Pro Starter will cost before they cross it. Sections 6 and 7 give you the numbers.",
        "A good habit is to check your running total each month. Add up sales including postage and tax for the last 12 full months. If you are above 80% of the limit, run the Pro numbers in this guide, so a move to Pro does not surprise you.",
      ],
    },
    {
      heading: "4. What free selling does not cover",
      paragraphs: [
        "Free selling removes the final value fee. It does not remove every cost. These still apply, based on eBay's pages.",
      ],
      bullets: [
        "Optional listing upgrades, such as a second category, subtitles, Buy It Now on an auction and scheduled listings in some categories.",
        "Promoted Listings, if you choose to run them. The cost depends on the campaign type. It is either a percentage of the sale after it sells or an upfront flat fee. eBay's page does not give a rate.",
        "The international sales fee, when the buyer's delivery address is outside Australia.",
        "Performance fees if your account is below standard or has a very high rate of items not as described.",
        "The dispute fee, if you are found responsible for a chargeback.",
        "The seller currency conversion charge, where eBay converts funds to another currency.",
        "Shipping labels and return labels. eBay's page says these are charged separately, and eBay's free selling page says label costs are deducted from sales proceeds.",
        "Buyer-side costs. eBay's free selling page says a buyer protection fee is paid by the buyer for non-Pro sellers. It is not deducted from your payout.",
      ],
    },
    {
      heading: "5. Listing fees and upgrades",
      paragraphs: [
        "Listing is generous. Every seller gets 250,000 free listings a month, on both free selling and Pro plans. Past that, eBay charges AU$1.00 per excess listing on free selling and on Pro Starter. The Pro page shows a lower excess fee of AU$0.06 for another plan, but its table is not clear about which plan, so check the live page if you list in huge numbers.",
        "Optional upgrades are charged whether or not the item sells. The amounts below include GST.",
      ],
      table: {
        caption: "Optional upgrade fees for Australian sellers (incl. GST). Source: eBay Australia selling fees page, checked 22 December 2026.",
        headers: ["Upgrade", "Fee"],
        rows: [
          ["List in 2 categories", "AU$1.00"],
          ["Subtitle", "AU$2.20"],
          ["Buy It Now added to an auction", "Free in most categories; AU$0.11 in a small number of categories"],
          ["Scheduled listing", "Free in most categories; AU$0.44 in a small number of categories"],
        ],
      },
      subsections: [
        {
          heading: "Categories with listing fees",
          paragraphs: [
            "A few categories carry listing or upgrade fees. eBay names them as Websites & Businesses for Sale, Gift Cards, Real Estate, Services, Flights, Tickets and Travel. If you sell in one of those, read the live page before you list.",
          ],
        },
      ],
    },
    {
      heading: "6. eBay Pro plans: monthly cost and fixed fees",
      paragraphs: [
        "Pro is eBay Australia's subscription for sellers who sell more. There are four plans. The table shows the monthly price, the fixed fee per order and the rate on the part of a sale above AU$4,000. All amounts include GST.",
        "Higher plans cost more each month, but their percentage rates are lower. A busy seller can come out ahead on a higher plan. A small seller usually does not.",
      ],
      table: {
        caption: "eBay Pro plans (incl. GST). Source: eBay Pro selling fees page, last updated 1 November 2026, checked 22 December 2026.",
        headers: ["Plan", "Monthly fee", "Fixed fee per order", "Rate on the part of a sale above AU$4,000"],
        rows: [
          ["Pro Starter", "AU$0", "AU$0.30", "2.5%"],
          ["Pro Basic", "AU$27.45", "AU$0.33", "2.75%"],
          ["Pro Featured", "AU$82.45", "AU$0.33", "2.75%"],
          ["Pro Anchor", "AU$604.95", "AU$0.33", "2.75%"],
        ],
      },
      subsections: [
        {
          heading: "How the percentage is set",
          paragraphs: [
            "eBay groups categories into tiers. The percentage applies to the total sale amount up to AU$4,000 per item. The part above AU$4,000 uses the lower rate in the table above.",
            "Tier 1 covers Home Appliances and Technology Devices. Tier 3 covers Vehicle Parts & Accessories. Tier 4 covers Business & Industrial, Collectables, Fashion, Media, Sporting Goods and Technology Accessories. Tier 2 covers everything else except NFTs and Services. NFTs are charged 5.5% of the total sale on every plan, and Services is a flat AU$44.00.",
            "The Tier 1 rates are the clearest on eBay's page. We use them in the examples in section 7. The Tier 2, 3 and 4 rows on the page are laid out in a way that does not make clear which percentage belongs to which plan, so we do not copy those rates here. Open the Pro selling fees page and read your category row.",
          ],
        },
      ],
    },
    {
      heading: "7. Worked examples: Pro fees on a Tier 1 item",
      paragraphs: [
        "Here is the fee on three sales in Tier 1, for each plan. The fee is the Tier 1 percentage times the total sale amount, plus the fixed fee. We use Tier 1 because its rates are clear on eBay's page. The Pro Starter Tier 1 rate is 13.4%. The Basic, Featured and Anchor rates are 8.03%, 7.26% and 6.82%. We computed every figure by script. All amounts include GST.",
      ],
      table: {
        caption: "Pro fees on a Tier 1 sale, by plan (computed by script, AU$ incl. GST)",
        headers: ["Total sale amount", "Pro Starter", "Pro Basic", "Pro Featured", "Pro Anchor"],
        rows: [
          ["AU$50", "AU$7.00", "AU$4.35", "AU$3.96", "AU$3.74"],
          ["AU$100", "AU$13.70", "AU$8.36", "AU$7.59", "AU$7.15"],
          ["AU$250", "AU$33.80", "AU$20.41", "AU$18.48", "AU$17.38"],
        ],
      },
      subsections: [
        {
          heading: "Is Pro Basic worth AU$27.45 a month?",
          paragraphs: [
            "On a AU$100 Tier 1 order, Pro Starter costs AU$13.70 in fees and Pro Basic costs AU$8.36. Basic saves AU$5.34 on each order. The monthly fee is AU$27.45. So Basic pays for itself after just over five such orders a month. In plain words, six orders of AU$100 in a month and Basic is cheaper.",
            "This is only for Tier 1 items, and it ignores listing fees. It also assumes all your sales are AU$100. Use your own average order value.",
          ],
        },
        {
          heading: "Is Pro Featured or Anchor worth it?",
          paragraphs: [
            "Featured costs AU$55.00 more a month than Basic. On a AU$100 Tier 1 order it saves AU$0.77. You would need about 72 such orders a month, which is about AU$7,143 in sales, before Featured beats Basic.",
            "Anchor costs AU$522.50 more than Featured. It saves AU$0.44 per AU$100 of sales in Tier 1. You would need about AU$118,750 of sales a month to break even against Featured. Anchor is built for large sellers.",
          ],
        },
        {
          heading: "A reminder about the free path",
          paragraphs: [
            "If you qualify for free selling, none of this applies. The free path charges no final value fee, so the break-even point for Basic against free selling is never reached on fees alone. Pro makes sense when your sales are above the AU$25,000 limit, or when you need what a plan offers beyond lower fees.",
          ],
        },
      ],
    },
    {
      heading: "8. How GST works on eBay fees",
      paragraphs: [
        "Australian GST of 10% is payable on eBay fees. eBay shows its fees inclusive of GST. eBay also says that fees are shown inclusive of GST unless the seller has an ABN and is registered for tax-exempt status. In that case GST is not charged on the fees.",
        "That means a fee of AU$13.70 on a Pro Starter sale already includes GST. The GST part is AU$13.70 divided by 11, which is about AU$1.25. The fee before GST is about AU$12.45.",
        "GST is a tax question, and your accountant is the right person to say what you can claim. Do not assume that you can or cannot claim it. Use this guide to find out what eBay charges, and ask your tax adviser how to treat it.",
        "When you compare your own costs to eBay's, compare like with like. If your supplier invoice shows an ex-GST amount and eBay's fees include GST, your profit sum will mix the two. Pick one basis and use it for every line.",
      ],
    },
    {
      heading: "9. The international sales fee",
      paragraphs: [
        "When the buyer's delivery address is outside Australia, eBay adds an international sales fee on top of any other fee. For Australian-registered sellers without a Pro plan, eBay's page states a rate of 3% of the total sale, GST included. The total includes item price, postage and handling, and tax. Pro plans show a lower rate of 1.1%.",
        "Here is an example. You sell an item to a buyer overseas. The total is AU$60. On free selling the international fee is 3% of AU$60, which is AU$1.80. On a AU$100 sale the fee is AU$3.00. On a Pro plan, a AU$100 sale would carry AU$1.10.",
        "Remember that free selling applies to buyers in Australia. So on a free-selling account an overseas sale pays the international fee, and you should check on eBay's page whether any other fee applies to it.",
      ],
    },
    {
      heading: "10. Performance fees, disputes and currency conversion",
      paragraphs: [
        "Three more fees can reach any Australian seller.",
        "Performance fees: if your account is rated Below Standard, eBay charges 5.5% of the total sale in all categories in the following calendar month. It rises to 6.6% after four or more consecutive months below standard. A Very High rate of items not as described does the same in the affected categories. If both apply, only the Below Standard fee is charged.",
        "That is real money, even on free selling. On a AU$100 sale, 5.5% is AU$5.50 and 6.6% is AU$6.60. A seller who thought the account was free would see a new cost appear. Protect your service rating.",
        "Dispute fee: AU$24.20 per dispute, including GST, when you are found responsible for a chargeback or a disputed amount.",
        "Seller currency conversion charge: 3.25%, applied when eBay converts funds to another currency, for example for listings on international eBay sites.",
      ],
    },
    {
      heading: "11. Fees for sellers registered outside Australia",
      paragraphs: [
        "If your seller registration is outside Australia and you do not have a Pro subscription, a different table applies. These rates are in AUD on eBay's Australian selling fees page.",
      ],
      table: {
        caption: "Fees for sellers registered outside Australia, no Pro subscription. Source: eBay Australia selling fees page, checked 22 December 2026.",
        headers: ["Fee", "Amount"],
        rows: [
          ["Fixed fee, all categories", "AU$0.30 per order"],
          ["Final value fee, most categories", "13.4% of the sale up to AU$4,000, plus 2.5% of the part above AU$4,000"],
          ["NFT category", "5.5% of the total sale"],
          ["Services category", "AU$44.00 flat"],
          ["Listing fees", "Same as Australian sellers: 250,000 free a month, AU$1.00 for each excess listing"],
        ],
      },
      subsections: [
        {
          heading: "Worked examples",
          paragraphs: [
            "A AU$100 sale in most categories: 13.4% of AU$100 is AU$13.40. Add AU$0.30 and the fee is AU$13.70.",
            "A AU$5,000 sale: 13.4% of the first AU$4,000 is AU$536.00. 2.5% of the extra AU$1,000 is AU$25.00. Add AU$0.30 and the fee is AU$561.30.",
            "eBay's page says the international sales fee for these sellers is shown on a separate country page, so check it if you ship to other countries.",
          ],
        },
      ],
    },
    {
      heading: "12. Worked profit examples",
      paragraphs: [
        "Fees only matter once you subtract them from your sale. Here are two worked profit examples. The sale price, item cost and label cost are assumptions for illustration. They are not eBay figures. We computed each result by script.",
        "Example one: free selling. You sell a used item for AU$40, with postage included in the price. You paid AU$22 for it, and the prepaid label costs AU$9. The final value fee is zero. Profit is 40 minus 22 minus 9, which is AU$9.00.",
        "Example two: the same sale, but on Pro Starter in Tier 1. The fee is 13.4% of AU$40, which is AU$5.36, plus AU$0.30, a total of AU$5.66. Profit is 40 minus 22 minus 9 minus 5.66, which is AU$3.34. The same sale keeps AU$5.66 less.",
        "This shows why the AU$25,000 line matters. For a thin-margin reseller, crossing it can change the whole business.",
      ],
      subsections: [
        {
          heading: "Work out the price you need",
          paragraphs: [
            "You can also work backward from the profit you want. On free selling there is no percentage fee, so price = cost + label + target profit. With a AU$22 cost, a AU$9 label and a AU$8 target, the price is AU$39.00.",
            "On Pro Starter in Tier 1, the fee grows with the price, so divide. Price = (cost + label + target profit + fixed fee) divided by (1 minus the rate). That is (22 + 9 + 8 + 0.30) divided by 0.866, which is AU$45.38. Check it: the fee is 13.4% of 45.38, which is AU$6.08, plus AU$0.30, a total of AU$6.38. Then 45.38 minus 6.38 minus 31 is AU$8.00.",
            "The price jumps from AU$39.00 to AU$45.38 to earn the same AU$8.00. That AU$6.38 gap is the whole cost of the Pro fee on this item.",
          ],
        },
      ],
    },
    {
      heading: "13. Dropshipping and free selling",
      paragraphs: [
        "Many dropshippers ask whether free selling helps them. Free selling removes the percentage fee, which is the biggest cost. But eBay says you will generally need to use eBay's prepaid shipping label. A supplier who ships on your behalf may not use that label, so read the free selling rules on eBay's page before you build a business on them.",
        "The limit also matters. AU$25,000 in 12 months, counting postage and tax, is a small amount for an active dropshipping store. Many stores will reach it and move to Pro Starter.",
        "Our rule is simple. Work out your profit on both paths. If the free path works only below the limit, plan your Pro numbers before you get there. The eBay dropshipping profit calculator can help.",
      ],
    },
    {
      heading: "14. Every fee in one table",
      paragraphs: [
        "Use this table as a quick map. It shows which fees apply to which seller. The details are in the sections above.",
      ],
      table: {
        caption: "Which fees apply to which Australian seller (AU$, incl. GST). Source: eBay Australia fee pages, checked 22 December 2026.",
        headers: ["Fee", "Free selling (AU registration, no Pro)", "Pro plan"],
        rows: [
          ["Final value (transaction) fee", "None on eligible sales", "Percentage by tier and plan"],
          ["Fixed fee per order", "Not listed on eBay's page for this path", "AU$0.30 Starter; AU$0.33 other plans"],
          ["Monthly plan fee", "None", "AU$0 to AU$604.95"],
          ["Free listings", "250,000 a month", "250,000 a month"],
          ["International sales fee", "3% of total sale", "1.1% of total sale"],
          ["Below Standard fee", "5.5%, then 6.6%", "5.5%, then 6.6%"],
          ["Dispute fee", "AU$24.20", "AU$24.20"],
          ["Currency conversion", "3.25%", "3.25%"],
        ],
      },
    },
    {
      heading: "15. How to check your fees on a real order",
      paragraphs: [
        "Do not trust any guide, ours included, without testing it on your own account. The check takes five minutes.",
        "Open your eBay statement and pick one recent order. Write down the total the buyer paid, including postage. Note which path you were on that month. If you were on free selling, the statement should show no final value fee. If you were on Pro, multiply the total by the tier rate for your plan and add the fixed fee.",
        "Compare your result with the fee on the statement. If it matches, your model is right. If it does not, look for an upgrade, an ad fee, a performance fee or an international fee on the same order.",
        "Then check the GST. eBay's fees are shown with GST included, so do not add GST on top again.",
        "Repeat this check after eBay announces any fee change, and when your 12-month sales pass about 80% of the AU$25,000 limit.",
      ],
    },
    {
      heading: "16. Common mistakes",
      paragraphs: [
        "These are the errors we see most often with Australian fees.",
      ],
      bullets: [
        "Assuming free selling means no fees at all. Upgrades, ads, the international fee, performance fees and label costs still apply.",
        "Forgetting that the AU$25,000 total includes postage and tax.",
        "Mixing fees that include GST with costs that do not.",
        "Using Pro rates from an old article. Check the date on eBay's page.",
        "Copying Tier 1 rates onto a Tier 4 item. The tier depends on your category.",
        "Ignoring the Below Standard fee. A bad month can add 5.5% to the sale.",
        "Not checking whether you can use eBay's prepaid label for your supply model.",
      ],
    },
    {
      heading: "17. A checklist before you list in Australia",
      paragraphs: [
        "Use this list each time you price something new.",
      ],
      bullets: [
        "Am I registered in Australia and not on a Pro plan?",
        "What are my total sales for the last 12 full months, including postage and tax?",
        "Which fee path am I on today, and which will I be on in three months?",
        "Which tier is my category, and what is the rate for my plan?",
        "Will I sell overseas, so the international fee applies?",
        "Have I added upgrades, ads and label costs to my profit sum?",
        "Are my costs and fees on the same GST basis?",
      ],
    },
    {
      heading: "18. Frequently asked questions",
      paragraphs: [
        "How much are eBay fees in Australia? It depends on your path. Eligible Australian sellers without a Pro plan pay no final value fee on sales of up to AU$25,000 in 12 months. Pro sellers pay a percentage plus a fixed fee of AU$0.30 or AU$0.33 per order. All eBay amounts include GST.",
        "Is selling on eBay Australia free? For eligible sellers, mostly yes. There is no final value fee. You still pay for optional upgrades, ads, international sales, performance fees and shipping labels. You need an Australian registration address, no Pro plan and AU$25,000 or less in sales over 12 months.",
        "What happens if I sell more than AU$25,000 on eBay Australia? eBay tells you on the 20th of the month and moves you to Pro Starter on the 1st of the next month. Pro Starter has no monthly cost, but you pay transaction fees when items sell.",
        "Does eBay Australia charge GST on fees? Yes. eBay's page says 10% Australian GST is payable on eBay fees, and fees are shown including GST. The exception is a seller with an ABN who is registered for tax-exempt status with eBay.",
        "How much is the eBay Pro Basic plan in Australia? It costs AU$27.45 a month including GST, with a AU$0.33 fixed fee per order. Pro Starter costs nothing monthly, Pro Featured is AU$82.45 and Pro Anchor is AU$604.95.",
        "What is the eBay international sales fee in Australia? It is 3% of the total sale, including GST, for Australian sellers without a Pro plan when the buyer's delivery address is outside Australia. The page shows 1.1% for Pro plans.",
        "Do I pay a fee if I am below standard? Yes. The Below Standard fee is 5.5% of the total sale in the following calendar month. It rises to 6.6% after four or more consecutive months. Keep your service metrics healthy.",
        "How many free listings do I get on eBay Australia? You get 250,000 free listings a month. After that, excess listings cost AU$1.00 each on free selling and on Pro Starter.",
      ],
    },
  ],
  tools: [
    { label: "eBay fee calculator", href: "/free-tools/ebay-fee-calculator" },
    { label: "Profit calculator", href: "/free-tools/profit-margin-calculator" },
    { label: "Break-even calculator", href: "/free-tools/ebay-break-even-calculator" },
    { label: "Dropshipping profit calculator", href: "/free-tools/ebay-dropshipping-profit-calculator" },
  ],
  sources: [
    { label: "eBay Australia selling fees (no Pro)", url: "https://www.ebay.com.au/help/selling/fees-credits-invoices/selling-fees?id=4822", checkedAt: "2026-12-22" },
    { label: "eBay Australia Pro selling fees", url: "https://www.ebay.com.au/help/selling/fees-credits-invoices/pro-selling-fees?id=4809", checkedAt: "2026-12-22" },
    { label: "eBay Australia store selling fees", url: "https://www.ebay.com.au/help/selling/fees-credits-invoices/store-selling-fees?id=4809", checkedAt: "2026-12-22" },
    { label: "eBay Australia free selling", url: "https://pages.ebay.com.au/free-selling-is-coming", checkedAt: "2026-12-22" },
    { label: "eBay Australia Seller Centre: selling fees", url: "https://www.ebay.com.au/sellercentre/selling-fees", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
