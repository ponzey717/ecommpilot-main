import type { GrowthGuide } from "@/content/growth-guides";

// Facts: eBay.com, eBay.co.uk and eBay.com.au payout and payment-hold help pages, checked 22 December 2026.
// Fee examples are plain arithmetic using the verified 13.6% final value fee and $0.40 per-order fee (orders above $10) for most categories on eBay.com.
export const guide: GrowthGuide = {
  slug: "ebay-payouts",
  title: "eBay Payout Explained: When You Get Paid and Why It Is Late",
  description: "Understand your eBay payout: the schedule options, how long it takes to reach your bank, why funds are held, and what to do when a payout is missing or late.",
  primaryKeyword: "ebay payout",
  region: "US, UK and Australia",
  status: "published",
  datePublished: "2027-04-05T06:00:00Z",
  dateModified: "2026-12-22",
  topic: "Fix a problem",
  readingMinutes: 16,
  lead: "An eBay payout is the money eBay sends to your bank after a sale, once fees are taken out. On eBay.com the money is usually ready for payout one to two days after the buyer pays, then takes one to three business days to reach your bank. Holds can make it slower. This guide shows how it works and how to fix a late payout.",
  introSummary: "On eBay.com, funds usually become available for payout 1 to 2 days after the buyer's payment is confirmed, unless the order is on hold. The default payout schedule is daily, and the bank then typically takes 1 to 3 business days. New sellers, high-priced items and unusual activity can trigger longer holds.",
  processFlowTitle: "From sale to your bank",
  processFlow: ["Buyer pays", "Funds processing", "Available for payout", "Payout initiated", "Funds reach your bank"],
  sections: [
    {
      heading: "1. What an eBay payout is", figure: { src: "/images/guides/ebay-seller-hub-payments-summary.png", alt: "Seller Hub financial summary showing total funds, payouts and charges and payout preferences", caption: "The Payments summary in Seller Hub: total funds, recent activity, payouts and charges. Payout details are hidden. Our own screenshot, December 2026. Your screen may look different by country and account." },
      paragraphs: [
        "When a buyer pays for your item, eBay takes the money first. It then removes its selling fees and any other costs it has charged, such as shipping labels bought through eBay. What is left is your money. Sending that money to your bank account or debit card is called a payout.",
        "So you are not paid the moment the buyer pays. There are always at least three stages. First the money is processing. Next it becomes available for payout. Last, a payout is started and the bank delivers it.",
        "Most late-payout worries come from not knowing which stage the money is in. If you can read the stage, you can usually tell whether everything is normal, whether there is a hold, or whether something needs your action.",
        "This guide uses the eBay.com rules first. Then it shows the UK and Australian differences. All figures come from eBay's own help pages, checked on 22 December 2026. eBay changes these rules from time to time, so confirm the details in the Payments tab of your Seller Hub.",
      ],
    },
    {
      heading: "2. The payout timeline on eBay.com",
      paragraphs: [
        "After the buyer's order is confirmed and you ship, eBay deducts selling fees and other costs. The remaining amount shows as Processing funds. Funds typically become Available for payout 1 to 2 days after the buyer's payment is confirmed, unless the transaction is on hold.",
        "Notice that the timing is measured from the buyer's payment, not from delivery. That is true for normal orders with no hold. Holds, which we explain in section 5, are the main exception.",
        "After a payout is started, the money typically takes 1 to 3 business days to reach a checking account. Weekends and bank holidays do not count as business days.",
      ],
      table: {
        caption: "Typical eBay.com payout timeline for a normal order with no hold",
        headers: ["Stage", "What it means", "Usual timing"],
        rows: [
          ["Processing funds", "eBay has the money and is taking off its fees", "From payment confirmation"],
          ["Available for payout", "The money is ready to send", "Typically 1 to 2 days after payment is confirmed"],
          ["Payout initiated", "eBay starts the transfer, based on your schedule", "Daily, weekly, biweekly or monthly"],
          ["In your bank", "Your bank makes the money available", "Typically 1 to 3 business days"],
        ],
      },
    },
    {
      heading: "3. Choosing a payout schedule",
      paragraphs: [
        "The default schedule on eBay.com is daily. You can switch to weekly, biweekly or monthly in your Payments settings. Each schedule has a fixed day.",
      ],
      table: {
        caption: "eBay.com payout schedules",
        headers: ["Schedule", "When the payout starts", "What it covers"],
        rows: [
          ["Daily", "Monday to Sunday, about 2 days after payment confirmation", "Funds that became available"],
          ["Weekly", "Tuesdays", "Sales from the prior Monday through Sunday"],
          ["Biweekly", "Every second Tuesday", "Funds from the two weeks before"],
          ["Monthly", "The first Tuesday of each month", "Funds from the month before"],
        ],
      },
      subsections: [
        {
          heading: "Which schedule is best for you",
          paragraphs: [
            "Daily is the fastest, and it is the best choice if you reinvest in stock or pay a supplier soon after each sale. It also gives you many small deposits, which can be harder to match to orders.",
            "Weekly puts a week of sales into one deposit. Many sellers find that easier to book. The cost is waiting a few extra days for each sale. Biweekly and monthly stretch that wait further, so they suit sellers who do not need the cash quickly.",
            "If you dropship, cash flow matters more. You usually pay the supplier before the payout arrives. A slower schedule means you carry the cost for longer. Use the profit calculators to check that you can float the supplier bill between the buyer paying and eBay paying you.",
          ],
        },
        {
          heading: "On-demand withdrawals",
          paragraphs: [
            "On weekly, biweekly or monthly schedules, you can request an on-demand withdrawal in the Payments tab. It is not available on the daily schedule. The money typically arrives in 1 to 3 business days.",
          ],
        },
      ],
    },
    {
      heading: "4. Express payouts and what they cost",
      paragraphs: [
        "If you cannot wait, eBay.com offers express payouts. There is a flat $2.00 fee per express payout, taken from your funds. The money typically arrives within 30 minutes to a verified debit card or bank account.",
        "Is it worth the fee? The fee is the same on any size of payout, so the cost is a bigger share of a small payout. Take one sale. A $40 item sold with free shipping carries a 13.6% final value fee of $5.44 and a $0.40 per-order fee, so the fees total $5.84. That leaves $34.16 before your own costs. A $2.00 express fee is 5.9% of that. On a $400 payout, the same $2.00 is half of one percent.",
        "Use express only when speed has real value. Waiting a few days costs you nothing. The page we read does not state a limit on how often you can use it, so check your Payments tab for your own options.",
      ],
    },
    {
      heading: "5. Why eBay holds your money",
      paragraphs: [
        "Holds are the number one reason a payout looks late. eBay uses several kinds of hold. Knowing which one applies tells you what to do.",
      ],
      bullets: [
        "Transaction hold: protects the sale for the buyer and seller and meets legal obligations. It can apply to one order, such as a high-priced item, or to all of your orders for a period.",
        "Payout hold: blocks funds that are already available, usually until an account issue is fixed.",
        "Payment dispute hold: applies when a buyer reports a problem, until the dispute or case is resolved.",
        "Extended hold: applies when eBay has concerns about an order in transit, such as tracking problems, or to give the buyer more time to review.",
        "Unusual activity hold: if you suddenly sell far more than usual, eBay may email you and hold funds on future orders that have not been delivered yet.",
      ],
      subsections: [
        {
          heading: "How long holds last on eBay.com",
          paragraphs: [
            "The hold length depends on who you are and how you ship. The next table gives the timing eBay lists on its payment hold page. Tracked shipping with an eBay label is the quickest path in every row.",
          ],
        },
      ],
      table: {
        caption: "Hold timing by seller type on eBay.com (from eBay's payment holds page)",
        headers: ["Seller type", "Funds released"],
        rows: [
          ["Brand-new private seller", "2 days after delivery confirmation (eBay label), 7 days (third-party label), or 31 days after payment (no tracking)"],
          ["Brand-new business seller", "24 hours after delivery confirmation (eBay label), or 15 days after payment (other methods)"],
          ["Occasional seller", "24 hours after delivery (tracked), or 31 days after payment (untracked)"],
          ["After a suspension or restriction", "Holds last 30 days after the restriction lifts"],
          ["Unusual activity or a sales spike (business seller)", "2 days after delivery or 31 days after payment"],
          ["High-priced items", "About 31 days after the transaction date"],
        ],
      },
    },
    {
      heading: "6. How new private sellers get faster funds",
      paragraphs: [
        "New private sellers on eBay.com can get funds within about 48 hours of payment once they meet two conditions. First, they need at least 10 completed sales totalling $150 or more in the last 5 years. Sales with refunds, returns, chargebacks, cancellations or cases do not count. Second, they need no more than 2 open requests, cases or transaction defects in the last 12 months.",
        "eBay checks these 15 days after the order is placed. Your Payments tab shows how close you are to the faster-funds criteria.",
        "The simple lesson is that clean selling pays you faster. Every case and cancellation pushes you back. That is one more reason to resolve buyer problems early.",
      ],
    },
    {
      heading: "7. How to see your payout status",
      paragraphs: [
        "Open Seller Hub and go to the Payments tab. It shows your sales transactions, your payouts, your payout settings and your reports. Held funds show as On hold, and the page shows release dates and your progress toward faster funds.",
        "eBay also gives each payout a status. Use this table to read it.",
      ],
      table: {
        caption: "eBay payout statuses and what to do",
        headers: ["Status", "What it means", "Your next move"],
        rows: [
          ["Created", "The payout has an ID and the process has started", "Wait"],
          ["In progress", "eBay is sending the payout", "Wait"],
          ["Funds sent", "eBay has sent the money to your bank", "Allow the bank's normal days"],
          ["Returned", "A problem occurred with the bank or eBay", "Check your bank details"],
          ["Blocked", "The payout method may be invalid, or eBay has blocked it", "Look for a hold or a payout method problem"],
          ["Canceled", "The payout failed and the money went back to available funds", "Check your bank details, then try again"],
        ],
      },
    },
    {
      heading: "8. UK and Australia: how payouts differ",
      paragraphs: [
        "The system is similar, but the details are not the same. Do not apply US timing to a UK or Australian account.",
      ],
      subsections: [
        {
          heading: "eBay.co.uk",
          paragraphs: [
            "Business sellers on the UK site get a daily payout by default, and can switch to weekly, fortnightly or monthly in Payout Settings. Weekly payouts start on Tuesdays, fortnightly ones every second Tuesday, and monthly ones on the first Tuesday of the month. On-demand withdrawals work on every schedule except daily.",
            "For business sellers, funds typically become available for payout 24 hours after the buyer's payment is confirmed, unless there is a hold. For private sellers with tracked post, the time is 2 calendar days after delivery is confirmed. For private sellers with untracked post or missing delivery confirmation, it is 14 calendar days from the order date.",
            "Once a withdrawal is sent, the UK page says funds take 0 to 4 business days to clear at the bank. If a payout falls on a bank holiday, it goes out on the next available payout day. The UK page points you to the Track your funds button in Seller Hub to look for holds. It does not list the UK hold lengths.",
          ],
        },
        {
          heading: "eBay.com.au",
          paragraphs: [
            "On the Australian site, sellers without a Pro plan can only request on-demand payouts. Pro sellers can choose daily, weekly, fortnightly or monthly payouts, plus on-demand. Sales proceeds typically become available within 48 hours of the buyer's payment, and longer if funds are on hold.",
            "Daily payouts start about 2 days after the order is confirmed, so a Monday order goes out on Wednesday. Weekly payouts go out on Tuesdays for the previous Monday to Sunday. Fortnightly payouts go out every second Tuesday and monthly payouts on the first Tuesday of the month. Once sent, the bank typically makes the money available in 1 to 2 business days. A payout that falls on a public holiday goes out on the next payout day.",
            "The Australian page we read does not list express payout fees.",
          ],
        },
      ],
    },
    {
      heading: "9. What to do when your payout is late or missing",
      paragraphs: [
        "Work through these checks in order. Most late payouts are explained by step 1 or step 2.",
      ],
      subsections: [
        {
          heading: "Step 1: Count the days properly",
          paragraphs: [
            "Start from the day the buyer's payment was confirmed. Add the 1 to 2 days eBay lists for funds to become available. Then find the next payout day on your schedule. Then add the bank's business days. A weekly payout for a Friday sale, for example, does not start until the following Tuesday, and the bank adds more days after that. That can be over a week, and it is normal.",
          ],
        },
        {
          heading: "Step 2: Look for a hold",
          paragraphs: [
            "Open the Payments tab and look for On hold next to the order. Compare the hold type with section 5. If it is a tracking hold, upload valid tracking. If it is a dispute hold, resolve the buyer's case. If eBay sent you a message about an extended hold, read it in My eBay and do what it says.",
          ],
        },
        {
          heading: "Step 3: Check the payout status",
          paragraphs: [
            "Find the payout in the list and read the status against the table in section 7. Returned, Blocked or Canceled usually point to your bank details or a payout hold.",
          ],
        },
        {
          heading: "Step 4: Check your payout method",
          paragraphs: [
            "Confirm the bank account or debit card details are correct and verified. A wrong digit or a closed account makes the payout come back. After you fix the details, the funds go back to available and a new payout is made on your schedule.",
          ],
        },
        {
          heading: "Step 5: Look for a payout hold on your account",
          paragraphs: [
            "Payout holds can be about registration, compliance, performance, an invalid payment method or tax information. On eBay.com, a tax information hold can mean a W-9 that needs to be validated. Performance holds can follow unusual activity or negative feedback. Fix the issue named in your account notices, and the hold clears.",
          ],
        },
        {
          heading: "Step 6: Contact eBay with the facts",
          paragraphs: [
            "If the timeline has passed and you see no hold, contact eBay. Have ready the order number, the payment date, the payout ID and the payout status. Do not open a new account. eBay tracks account information across accounts.",
          ],
        },
      ],
    },
    {
      heading: "10. Mistakes that slow your money down",
      paragraphs: [
        "Most delays are caused by one of a few habits. Fix these and your payouts get faster and more predictable.",
      ],
      bullets: [
        "Shipping without tracking. eBay's page says untracked shipments take longer to pay out.",
        "Uploading tracking late, or uploading a number that is not tied to the order.",
        "Ignoring buyer cases while funds are held. Funds can be used to refund the buyer on the same transaction.",
        "Selling a high-priced item as a new seller without planning for a hold of around 31 days.",
        "Suddenly selling far more than usual and being surprised by an unusual activity hold.",
        "Letting bank details go out of date after you change banks.",
        "Forgetting local pickup rules. For local pickup, scan or enter the buyer's pickup code to confirm delivery.",
        "Picking a monthly schedule and then being short of cash for the next supplier bill.",
      ],
    },
    {
      heading: "11. Plan your cash flow around the payout",
      paragraphs: [
        "A payout is not profit. It is your sale price minus eBay's fees. You still have to pay your supplier, your shipping and any ad costs from it. Use this simple routine to stay safe.",
        "First, work out your profit per order with the profit calculator before you list. Second, list your cash gap: the number of days between paying your supplier and getting your payout. Third, make sure you have enough cash to cover that gap for your busiest week, not just an average week.",
        "Here is an example with plain numbers. You dropship a $40 item and pay your supplier $22 on the day of the sale. Your eBay fees are $5.84, as in section 4. After the sale, you wait for funds to become available, for the next payout day and for the bank. If that is eight days in total, your $22 is out of your pocket for eight days. If you make ten such sales a week, you need $220 of working cash, and more if you grow.",
        "If a hold applies, the gap is longer. New sellers on eBay.com can wait many days for a tracked order, or 31 days with no tracking. Plan your first month with that in mind.",
        "Also remember that eBay is rolling out eBay balance in the US. eBay's page says that starting 4 November 2026, eligible US sellers gradually get an eBay balance, with on-demand payouts by default, and a balance that has not been used for 330 days is paid out automatically. Check your Payments tab to see which option you have.",
      ],
    },
    {
      heading: "12. Reading what you actually get: a worked example",
      paragraphs: [
        "A payout is not the sale price. To see what lands in your bank, subtract the fees. We use the eBay.com rate for most categories: 13.6% of the total sale amount, plus $0.40 per order for orders above $10. We assume free shipping, no buyer tax and no ads. Your category may charge a different rate, so check the fee page for it.",
        "The table shows four sales. The final value fee is a percentage of the total sale amount, which includes any shipping you charge. The per-order fee is a flat amount.",
      ],
      table: {
        caption: "What is left after eBay fees (13.6% plus $0.40 per order, no ads, no buyer tax)",
        headers: ["Sale price", "Final value fee", "Per-order fee", "Left before your own costs"],
        rows: [
          ["$20", "$2.72", "$0.40", "$16.88"],
          ["$40", "$5.44", "$0.40", "$34.16"],
          ["$100", "$13.60", "$0.40", "$86.00"],
          ["$250", "$34.00", "$0.40", "$215.60"],
        ],
      },
      subsections: [
        {
          heading: "Where the payout total can look different",
          paragraphs: [
            "If you buy a shipping label through eBay, the cost is taken from your funds. If you run ads, the ad fee is charged separately. If an order is refunded, the money comes out of your funds, and held funds can be used for that refund.",
            "So the amount in your bank can be smaller than any one sale suggests. Open the Payments tab and the payout report to see which orders and costs make up each deposit. Match a deposit to its orders once a week. That habit catches mistakes early and makes your bookkeeping much easier.",
          ],
        },
        {
          heading: "A simple weekly payout check",
          paragraphs: [
            "Pick one day each week. Open the Payments tab. Check that every payout shows Funds sent. Check that no order has been On hold for longer than the timing in section 5. Write down any order that needs tracking or a reply. Ten minutes a week is enough to stop a small problem growing into a late payout.",
          ],
        },
      ],
    },
    {
      heading: "13. Private sellers and business sellers",
      paragraphs: [
        "eBay treats private sellers and business sellers differently in the timing tables above. On eBay.com, a brand-new business seller sees funds released 24 hours after delivery confirmation with an eBay label, while a brand-new private seller sees 2 days. The UK page makes a similar split: business sellers wait for 24 hours after payment, while private sellers wait for delivery confirmation or 14 days without it.",
        "If you sell regularly to make a profit, check which account type you hold. The right choice depends on your local laws and tax position, and we cannot advise on that. Your eBay account settings and eBay's registration pages explain the options. The payout schedule you see is tied to the account type you hold.",
        "Whichever account you have, the best habits are the same: ship with tracking, upload it on time and answer buyers quickly.",
      ],
    },
    {
      heading: "14. Frequently asked questions",
      paragraphs: [
        "How long does an eBay payout take to reach my bank? On eBay.com, funds typically become available for payout 1 to 2 days after the buyer's payment is confirmed. After the payout starts, the bank typically needs 1 to 3 business days. On eBay.com.au, the bank typically needs 1 to 2 business days. On eBay.co.uk, the page says 0 to 4 business days.",
        "Why is my eBay payout on hold? The common reasons are a new account, a high-priced item, a buyer dispute, tracking problems, unusual activity or a sudden rise in sales, and account issues such as missing tax information. The Payments tab shows the hold and a release date.",
        "How often does eBay pay sellers? The default schedule on eBay.com is daily. You can switch to weekly, biweekly or monthly. Weekly payouts start on Tuesdays, biweekly payouts every second Tuesday, and monthly payouts on the first Tuesday of the month.",
        "What does an express payout cost? On eBay.com, an express payout has a flat $2.00 fee, and the money typically arrives within 30 minutes to a verified debit card or bank account. The UK and Australian pages we read do not list this fee.",
        "Why does my payout show Returned or Blocked? Returned means there was a problem with the bank or eBay, so check your bank details. Blocked can mean the payout method is invalid or that a hold applies. Fix the issue, and the money goes back to available funds.",
        "Does eBay pay me when the buyer pays or when the item arrives? On eBay.com, normal orders become available based on the buyer's payment, not delivery. But holds for new sellers and some orders are tied to delivery confirmation, which is why tracking matters.",
        "Can I get my eBay money faster as a new seller? New private sellers on eBay.com can get funds within about 48 hours if they have at least 10 completed sales totalling $150 or more in the last 5 years and no more than 2 open requests, cases or defects in the last 12 months. Using tracked shipping also helps.",
        "What should I do if my eBay payout never arrives? Check for a hold, check the payout status, confirm your bank details, and count the days for your schedule. If everything looks right and the time has passed, contact eBay with your order number, payment date and payout ID.",
      ],
    },
  ],
  tools: [
    { label: "eBay fee calculator", href: "/free-tools/ebay-fee-calculator" },
    { label: "eBay profit calculator", href: "/free-tools/profit-margin-calculator" },
    { label: "eBay dropshipping profit calculator", href: "/free-tools/ebay-dropshipping-profit-calculator" },
  ],
  sources: [
    { label: "Getting paid for items you've sold (eBay.com)", url: "https://www.ebay.com/help/selling/getting-paid/payouts-work-managed-payments-sellers?id=4814", checkedAt: "2026-12-22" },
    { label: "Payments on hold (eBay.com)", url: "https://www.ebay.com/help/selling/getting-paid/getting-paid-items-youve-sold/payments-hold-managed-payments-seller?id=4816", checkedAt: "2026-12-22" },
    { label: "Getting paid for items you've sold (eBay.co.uk)", url: "https://www.ebay.co.uk/help/selling/getting-paid/getting-paid-items-sold?id=4814", checkedAt: "2026-12-22" },
    { label: "Getting paid for items you've sold (eBay.com.au)", url: "https://www.ebay.com.au/help/selling/getting-paid/getting-paid-items-sold?id=4814", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
