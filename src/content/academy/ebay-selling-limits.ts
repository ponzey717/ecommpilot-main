import type { GrowthGuide } from "@/content/growth-guides";

// Facts: eBay.com, eBay.co.uk and eBay.com.au selling limits help pages, seller standards page and multiple accounts page, checked 22 December 2026.
// eBay does not publish a standard limit figure on these pages, so this guide gives none.
export const guide: GrowthGuide = {
  slug: "ebay-selling-limits",
  title: "eBay Selling Limits: How to Check and Raise Yours",
  description: "Learn how eBay selling limits work, where to find your monthly limit, what happens when you hit it, and the steps that help you request a higher limit.",
  primaryKeyword: "ebay selling limits",
  region: "US, UK and Australia",
  status: "published",
  datePublished: "2027-01-25T06:00:00Z",
  dateModified: "2026-12-22",
  topic: "Fix a problem",
  readingMinutes: 15,
  lead: "eBay selling limits cap how much you can list and sell each month, so you grow at a safe pace. To see yours, open Seller Hub, go to Overview and scroll to Monthly limits. eBay reviews your account every month and can raise the limit based on sales volume and buyer feedback. You can also ask for an increase.",
  introSummary: "eBay selling limits are monthly caps on what a seller can list and sell. Active and sold listings both count. You can see your limit in Seller Hub under Overview, Monthly limits. eBay reviews accounts monthly and adjusts limits using sales volume and buyer feedback, and you can request an increase when you near the limit.",
  processFlowTitle: "How to work with your limit",
  processFlow: ["Check Monthly limits", "Plan your listings", "Keep performance high", "Request an increase", "Review next month"],
  sections: [
    {
      heading: "1. What eBay selling limits are",
      paragraphs: [
        "A selling limit is a cap on how much you can sell on eBay in a month. eBay uses limits to help new and growing sellers expand at a pace that is easy to manage. It is not a punishment. Almost every new account has one.",
        "The limit applies to your account. It resets or renews monthly. Your limit is not the same as your listing fees, and it is not the same as a restriction. A restriction stops your account. A limit only caps your volume.",
        "eBay's own pages do not publish a standard limit figure. The number depends on your account, your sales volume and your buyer feedback. Because eBay gives no public number, we will not guess one. Many blogs quote round numbers, but those come from seller reports, not from eBay. Your Seller Hub shows the real figure for you.",
        "This guide uses eBay's help pages for the US, UK and Australia, checked on 22 December 2026. It shows where to look, what counts, how to ask for more and how to plan your listings while you are capped.",
      ],
    },
    {
      heading: "2. How to check your selling limit",
      paragraphs: [
        "It takes one minute. Open Seller Hub. Go to the Overview tab. Scroll down to the section called Monthly limits. That section shows your current allowance.",
        "Look at it before you plan a listing day. Write down two things: how much of your limit you have used, and when it renews. Check it again after each batch of listings.",
        "On the UK site, eBay also mentions the My eBay All Selling view, where the Monthly selling limits section appears with the option to request higher selling limits when you have another, older account.",
        "If you cannot find the section, make sure you have signed in to the right eBay site and the right account. Limits are per account and per site.",
      ],
      bullets: [
        "Seller Hub, Overview tab, Monthly limits section.",
        "My eBay Selling overview, for the link to request higher limits on a linked account.",
        "Messages: eBay sends a message when you get close to your limit.",
      ],
    },
    {
      heading: "3. What counts toward your limit",
      paragraphs: [
        "Two things count: active listings and sold listings. If you list an item, it uses part of your limit. If it sells, it still counts. So a limit is about activity in the month, not only what is live today.",
        "Good 'Til Cancelled listings count too. eBay says they do not renew automatically once you hit the maximum. That matters because many sellers use GTC listings for steady stock. If you reach your limit, those listings can stop renewing and fall out of your store without a warning that you notice.",
        "Limits still apply even if you have free listings left. The UK page says this directly. And on the UK page, eBay also says limits may apply to Shop subscribers. So a subscription does not remove the cap.",
        "On the Australian page, eBay also says the limit is separate from the monthly sales calculation that decides eligibility for free selling. They are two different counters.",
      ],
      table: {
        caption: "What counts and what does not (from eBay's help pages)",
        headers: ["Item", "Counts toward the limit"],
        rows: [
          ["Active listings", "Yes"],
          ["Sold listings", "Yes"],
          ["Good 'Til Cancelled listings", "Yes, and they do not renew automatically at the maximum"],
          ["Free listings still available", "Limits still apply"],
          ["Store or Shop subscription", "Limits may still apply"],
        ],
      },
    },
    {
      heading: "4. What happens when you reach your limit",
      paragraphs: [
        "If you go over your limit, eBay may end the listings you created over it. You can relist them when your monthly allowance renews or when your limit increases.",
        "That has a real cost for a dropshipper. A listing that is ended before it has a chance to sell loses its place in search and any watchers it gathered. If you run ads on it, you pay for traffic to a listing that may end. Plan so that your best items are listed first.",
        "eBay also messages you when you get near your limit. Act on that message. It is your signal to either request an increase or choose which listings to keep.",
        "One more point: a limit in one category is not the same as an account limit. We cover category limits in section 6.",
      ],
    },
    {
      heading: "5. How eBay sets and changes your limit",
      paragraphs: [
        "eBay says it reviews your account every month and adjusts your limit automatically. The adjustment is based on your sales volume and the feedback you receive from buyers.",
        "So the drivers are simple. Sell steadily. Ship on time. Keep buyers happy. If you do that, your limit can go up without you asking.",
        "Performance also matters. eBay's seller standards page says that if your seller level is Below Standard, your selling limits may decrease right after the evaluation. Limits are lifted on the same timeline if your level improves. The evaluation happens on the 20th of each month.",
        "That is why the same habits that protect a seller from a restriction also help the limit. Read our Top Rated Seller guide for the numbers eBay checks.",
      ],
      table: {
        caption: "What can push your limit up or down (from eBay's pages)",
        headers: ["Driver", "Effect"],
        rows: [
          ["Steady sales volume", "Can support a higher limit at the monthly review"],
          ["Good buyer feedback", "Can support a higher limit at the monthly review"],
          ["Strong selling performance and sales metrics", "May qualify you to request an increase"],
          ["Below Standard seller level", "Selling limits may decrease"],
          ["Improving back to standard", "Limits are lifted on the same timeline"],
        ],
      },
    },
    {
      heading: "6. Category limits",
      paragraphs: [
        "Besides the account limit, eBay says new sellers in a particular category may face category-specific limits. These are usually removed once you have a good track record, though other limits may still apply.",
        "The temptation is to list in a different category to avoid the cap. Do not do it. eBay says that listing in the wrong category to get around a limit violates its search and browse manipulation policy. Put every item in the category that fits it.",
        "eBay's UK Seller Centre also describes limits that guard against fakes in some sensitive item types. We could not confirm the details on a current page, so check your own site's help for any item you plan to list in a sensitive area.",
        "If you plan to dropship in a category where you have no sales history, start small. Test a few items, ship them well and let your record build.",
      ],
    },
    {
      heading: "7. How to request a higher limit",
      paragraphs: [
        "eBay's pages describe two ways to ask for more. Both are free.",
      ],
      subsections: [
        {
          heading: "Option 1: Use the message or the button",
          paragraphs: [
            "eBay says strong selling performance and sales metrics may qualify you for a higher limit. When you get close to your limit, eBay sends you a message. You can request an increase from that message, or use the Request a limit increase button on the limits page.",
            "You may need to give contact or business details. Have them ready: your name, address, phone number and a short description of what you sell. Use the same details that are on your account.",
          ],
        },
        {
          heading: "Option 2: Link an older, established account",
          paragraphs: [
            "If you have another seller account that is more established, you may be able to link it and raise your limits. The option appears as Request higher selling limits, in the Monthly selling limits section of My eBay's Selling overview.",
            "Be careful here. eBay's multiple accounts page allows more than one account for legitimate reasons, but it says opening new accounts to avoid selling restrictions or limits is not allowed. Only link accounts that you own and that are legitimate and in good standing.",
          ],
        },
      ],
    },
    {
      heading: "8. A 60-day plan to earn a higher limit",
      paragraphs: [
        "eBay gives no promised timeline, and we will not either. But we can give you a plan that follows what eBay says drives limits: performance, volume and feedback.",
      ],
      subsections: [
        {
          heading: "Days 1 to 15: set up a clean process",
          paragraphs: [
            "List a small number of products that you can really fulfil. Set a handling time you can keep. Write accurate titles and descriptions. Make sure your supplier gives valid tracking. Check your monthly limit and write down your starting point.",
          ],
        },
        {
          heading: "Days 16 to 30: ship and communicate",
          paragraphs: [
            "Upload tracking on time. Reply to every message within a day. Fix problems before a buyer opens a case. Watch your Seller Dashboard for defects. Do not cancel orders unless you must.",
          ],
        },
        {
          heading: "Days 31 to 45: use the monthly review",
          paragraphs: [
            "eBay reviews accounts monthly. Check your Monthly limits again after the review and compare it with day 1. If it rose, good. If not, do not panic. Keep the process steady.",
          ],
        },
        {
          heading: "Days 46 to 60: ask when you are close",
          paragraphs: [
            "When eBay messages you that you are near the limit, or when you are close to it, use the request button. Give accurate details. Explain, in a line or two, that your performance is clean and that you want to list more of the same products. Then wait. Do not send repeat requests every day.",
          ],
        },
      ],
    },
    {
      heading: "9. Planning your listings while you are capped",
      paragraphs: [
        "A limit forces you to choose. That is not all bad. It pushes you toward your best products first. Use this method.",
        "First, rank your products by profit per order, not by price. Use the profit calculator to get the net profit for each. Second, rank them by how reliable your supplier is. A product that sells but often fails delivery will cost you in cases. Third, use the sold-items research from our research guide to pick items that have real recent sales. Then spend your limit on the top group.",
        "Here is a made-up example with plain logic. Imagine your limit lets you have room for twenty more listings this month. You have forty candidate products. Do not list the first twenty you find. Sort the forty by profit per order and supplier reliability, and list the best twenty. Next month, if your limit rises, add the next group.",
        "Also remember that sold listings count. A very fast-selling item uses limit as it sells. So a high-volume product may use up your allowance faster than a slow seller. That is fine if it is also your most profitable one.",
        "Avoid padding your store with weak items just to look busy. They use limit and add no profit.",
      ],
      bullets: [
        "Rank by profit per order and by supplier reliability.",
        "List your best products first.",
        "Keep a short waiting list for the next month.",
        "Do not use Good 'Til Cancelled for items you may not be able to renew at the cap.",
        "Check Monthly limits after each batch of listings.",
      ],
    },
    {
      heading: "10. Selling limits, restrictions and Below Standard: do not mix them up",
      paragraphs: [
        "Sellers often treat all three as one problem. They are not the same.",
      ],
      table: {
        caption: "Three different things",
        headers: ["What", "What it is", "Where to look"],
        rows: [
          ["Selling limit", "A monthly cap on volume", "Seller Hub, Overview, Monthly limits"],
          ["Below Standard level", "A performance level that can reduce limits and raise fees", "Seller Dashboard"],
          ["Restriction or suspension", "A block on account activity", "My eBay Messages; our suspension guide"],
        ],
      },
      subsections: [
        {
          heading: "How they connect",
          paragraphs: [
            "Poor performance can lead to Below Standard, which can reduce your limit. Long periods Below Standard can lead to restrictions. So caring about your limit means caring about your seller level.",
            "If your account is restricted or suspended, a limit increase will not fix it. Read the notice in Messages and follow it first.",
          ],
        },
      ],
    },
    {
      heading: "11. Common mistakes",
      paragraphs: [
        "These mistakes waste limit or put your account at risk.",
      ],
      bullets: [
        "Listing in the wrong category to avoid a cap. eBay treats this as search manipulation.",
        "Opening new accounts to escape a limit. eBay's multiple accounts page says this is not allowed.",
        "Ignoring the message that says you are near your limit.",
        "Filling the limit with weak products on the first day of the month.",
        "Forgetting that sold listings and GTC listings count.",
        "Asking for an increase before you have steady sales and clean performance.",
        "Sending many requests in a row.",
        "Copying a number from a blog and believing it is your limit.",
      ],
    },
    {
      heading: "12. A worked example of limit planning",
      paragraphs: [
        "This is a made-up example to show the method. The numbers are not eBay figures. We assume your Monthly limits section shows room for 20 more items this month, and that you have 40 candidate products.",
        "We also assume the profit per sale for each product, using the eBay.com rate for most categories: 13.6% of the total sale amount plus $0.40 per order for orders above $10, free shipping and no ads. We take a $40 item with a supplier cost of $22 including shipping. The fees are $5.84, so the profit is $40 - $22 - $5.84 = $12.16. A $25 item with a supplier cost of $17 has fees of $3.80 and a profit of $4.20.",
        "If you can only list 20, the $40 item is the better use of your limit. It earns about three times as much profit per sale. The cheaper item may sell more often, but it needs far more sales to earn the same money, and each sale also uses limit.",
      ],
      table: {
        caption: "Profit per sale for two sample items (13.6% fee plus $0.40, free shipping, no ads)",
        headers: ["Item", "Sale price", "Supplier cost", "eBay fees", "Profit"],
        rows: [
          ["Item A", "$40.00", "$22.00", "$5.84", "$12.16"],
          ["Item B", "$25.00", "$17.00", "$3.80", "$4.20"],
        ],
      },
      subsections: [
        {
          heading: "What this teaches",
          paragraphs: [
            "Limits reward quality. When room is short, list the products with the best profit per sale, the most reliable supplier and the most proven demand. When your limit grows, add the rest.",
            "Try your own numbers in the dropshipping profit calculator. It uses reviewed eBay fee schedules for the US, UK and Australia.",
          ],
        },
      ],
    },
    {
      heading: "13. How to word your increase request",
      paragraphs: [
        "eBay's pages say you may need to give contact or business details. They do not give a form to copy, so keep your request short and true.",
        "Here is an outline. Hello, my user ID is [ID]. I am close to my monthly selling limit. I sell [type of products] and I ship with tracked delivery within [handling time]. My recent feedback and seller level are good. I would like to list more of the same products. Please review my account for a higher limit. Thank you.",
        "Do not give figures you cannot prove. Do not claim to be a large business if you are not. Do not repeat the request every day. Wait for the next monthly review, which is when eBay adjusts limits automatically.",
      ],
    },
    {
      heading: "14. Checklist before you ask for more",
      paragraphs: [
        "Use this list. If you can tick most of the boxes, your request is stronger.",
      ],
      bullets: [
        "Your seller level is Above Standard or better on your Seller Dashboard.",
        "You have no open cases that you have not answered.",
        "Your tracking is uploaded within your handling time.",
        "Your recent buyer feedback is positive.",
        "You are close to your limit or eBay has sent a message about it.",
        "Your contact and business details in your account are correct.",
        "You have not tried to bypass the limit by changing categories or opening accounts.",
      ],
    },
    {
      heading: "15. UK and Australia notes",
      paragraphs: [
        "The eBay.co.uk and eBay.com.au pages describe the same system as the US page: a monthly review, active and sold listings counting, Good 'Til Cancelled listings counting, a Monthly limits section in Seller Hub Overview and an increase request button.",
        "The UK page adds that limits still apply when you have free listings left and may apply to eBay Shop subscribers. The Australian page adds that the selling limit is separate from the monthly sales calculation for eligibility for free selling.",
        "None of the pages we read gives a standard limit amount. In every country, the amount you see in Seller Hub is the one that counts. If you sell on more than one eBay site, check each one, because limits are tied to the account and the site.",
      ],
    },
    {
      heading: "16. Frequently asked questions",
      paragraphs: [
        "How do I check my eBay selling limit? Open Seller Hub, go to the Overview tab and scroll down to the Monthly limits section. It shows your current allowance. eBay also sends a message when you are close to your limit.",
        "What counts toward my eBay selling limit? Active listings and sold listings both count. Good 'Til Cancelled listings count too, and they do not renew automatically once you reach the maximum. Limits still apply even if you have free listings left.",
        "How do I increase my eBay selling limit? eBay reviews accounts monthly and adjusts limits based on sales volume and buyer feedback. You can also request an increase from the message eBay sends when you are near your limit, or with the Request a limit increase button. You may need to give contact or business details.",
        "What happens if I go over my selling limit? eBay may end the listings you created over your limit. You can relist them when your monthly allowance renews or when your limit increases.",
        "Can I raise my limit by linking another account? If you have another, more established seller account, you may be able to link it. Look for Request higher selling limits in the Monthly selling limits section of My eBay's Selling overview. Opening new accounts just to avoid limits is not allowed.",
        "Why do new sellers have category limits? eBay says new sellers in a category may face category-specific limits, which are usually removed once you have a good track record. Do not list in the wrong category to avoid them, because that breaks eBay's search and browse manipulation policy.",
        "Can a Below Standard seller level lower my selling limit? Yes. eBay says that after an evaluation that puts you Below Standard, your selling limits may decrease. Limits are lifted on the same timeline if your level improves.",
        "How much can a new eBay seller sell? eBay does not publish a standard figure on its help pages. The limit depends on your account, so check the Monthly limits section in Seller Hub for your number.",
      ],
    },
  ],
  tools: [
    { label: "eBay profit calculator", href: "/free-tools/profit-margin-calculator" },
    { label: "eBay dropshipping profit calculator", href: "/free-tools/ebay-dropshipping-profit-calculator" },
    { label: "eBay fee calculator", href: "/free-tools/ebay-fee-calculator" },
  ],
  sources: [
    { label: "Selling limits (eBay.com)", url: "https://www.ebay.com/help/selling/listings/selling-limits?id=4107", checkedAt: "2026-12-22" },
    { label: "Selling limits (eBay.co.uk)", url: "https://www.ebay.co.uk/help/selling/listings/selling-limits?id=4107", checkedAt: "2026-12-22" },
    { label: "Selling limits (eBay.com.au)", url: "https://www.ebay.com.au/help/selling/listings/selling-limits?id=4107", checkedAt: "2026-12-22" },
    { label: "Seller levels and performance standards (eBay.com)", url: "https://www.ebay.com/help/selling/selling-seller-performance/seller-performance-standards?id=4347", checkedAt: "2026-12-22" },
    { label: "Multiple accounts (eBay)", url: "https://export.ebay.com/en/first-steps/how-use-ebay-seller-account/multiple-accounts/", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
