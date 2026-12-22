import type { GrowthGuide } from "@/content/growth-guides";

// Facts: eBay.com and eBay.co.uk help pages for unpaid items, cancelling orders, seller standards and returns, checked 22 December 2026. Examples are plain arithmetic.
export const guide: GrowthGuide = {
  slug: "common-ebay-seller-problems",
  title: "Unpaid Item Case on eBay: What to Do When a Buyer Won't Pay",
  description: "Unpaid item case ebay explained: the 4-day rule, how to cancel for non-payment, what happens to fees and feedback, and how to fix other common seller problems.",
  primaryKeyword: "unpaid item case ebay",
  region: "US and UK (steps checked on eBay.com and eBay.co.uk)",
  status: "published",
  datePublished: "2027-04-22T06:00:00Z",
  dateModified: "2026-12-22",
  topic: "Fix a problem",
  readingMinutes: 15,
  lead: "A buyer wins your item or clicks Buy It Now, and then nothing happens. No payment. No message. This is the most common headache for new eBay sellers. The good news is that the fix is short and clear. Here is exactly what the current eBay help pages say, step by step, plus the other seller problems you are likely to meet in your first year.",
  introSummary: "An unpaid item case on eBay is what sellers call the process for a buyer who commits to buy but never pays. On the eBay help pages we checked, buyers must pay within 4 calendar days. After that you can use Cancel order and pick Buyer hasn't paid. Do it within 30 days so the item can be relisted.",
  processFlowTitle: "How to handle a buyer who has not paid",
  processFlow: ["Wait for the 4 days to pass", "Send a short message", "Cancel: Buyer hasn't paid", "Relist or second chance offer", "Check your fee statement"],
  sections: [
    {
      heading: "1. What an unpaid item case is, in plain words",
      paragraphs: [
        "An unpaid item is a sale where the buyer committed to buy but did not pay. A buyer commits when they win an auction, use Buy It Now, or have an offer accepted. eBay's unpaid item policy says buyers must pay within 4 calendar days.",
        "For many years, sellers had to open a formal unpaid item case. They did this in the Resolution Center and then waited for the case to close. You will still see this old name in blogs, forum posts and old videos. Many sellers still search for it, which is why this guide uses the same words.",
        "On the current eBay help pages we checked, the steps are simpler. You use a Cancel order button and choose the reason Buyer hasn't paid. The page we read for eBay.com and the page for eBay.co.uk describe the same steps. If your account still shows the older case screens, follow what your screen says. The ideas below stay the same.",
        "The main point is this: you do not need to chase the buyer, argue, or leave a bad review. You wait for the clock, you cancel, and the item goes back on sale.",
      ],
    },
    {
      heading: "2. The timeline: what happens on which day",
      paragraphs: [
        "The clock starts when the buyer commits to buy. For an auction, that is when the listing ends. Here is the timeline from eBay's help pages.",
        "Keep one thing in mind. The days are calendar days, not business days. Weekends and holidays count.",
      ],
      table: {
        caption: "Unpaid item timeline on eBay.com and eBay.co.uk",
        headers: ["When", "What happens", "Source note"],
        rows: [
          ["Day 0", "The buyer wins the auction or commits to buy.", "Start of the clock."],
          ["24 hours later", "eBay emails the buyer a payment reminder.", "You do not need to contact the buyer."],
          ["48 hours later", "eBay emails a second reminder.", "Same as above."],
          ["4 calendar days", "Buyers must have paid. You can now cancel the order for Buyer hasn't paid.", "Policy says buyers must pay within 4 calendar days."],
          ["Up to 30 days", "Cancel within 30 days of the buyer's commitment so the item can be relisted.", "From the unpaid items help page."],
        ],
      },
    },
    {
      heading: "3. Step by step: how to cancel an order for non-payment",
      paragraphs: [
        "Follow these steps once 4 or more calendar days have passed. They match the cancel-order help page on eBay.com.",
      ],
      bullets: [
        "Go to Orders in Seller Hub or My eBay.",
        "Find the order that has not been paid.",
        "Choose More actions, then Cancel order.",
        "Select the reason Buyer hasn't paid. This reason only appears after 4 full calendar days.",
        "Click Submit.",
      ],
      subsections: [
        {
          heading: "What happens right after you cancel",
          paragraphs: [
            "For a single-quantity Buy It Now listing, eBay relists the item automatically. You can say No next to Relist item if you do not want that.",
            "For an auction, you can make a second chance offer to the next highest bidder. Check what your screen offers.",
            "Any feedback the buyer left is removed when the order is cancelled for non-payment. eBay's page also says that if you cancel because the buyer did not pay, your seller standards are not affected.",
          ],
        },
        {
          heading: "When you have a combined invoice",
          paragraphs: [
            "Sometimes a buyer wins several items from you and you send one invoice. In that case, the 4-day count starts when the invoice was sent to the buyer. If you use the automatic setting, eBay uses the most recent item on the invoice. This stops you from cancelling too early.",
          ],
        },
      ],
    },
    {
      heading: "4. Should you message the buyer first?",
      paragraphs: [
        "eBay already sends two reminder emails, so you do not have to. But a short, polite message can save a sale. Many buyers simply forget. Some had a payment problem. Some bought two similar items by mistake.",
        "Send one message after the second reminder. Keep it friendly and plain. Say the item is waiting, say how to pay, and say what you will do if you do not hear back. For example: Hello, thank you for buying. I can see the order is not paid yet. If you still want it, please pay today. If I do not hear from you, I will cancel the order after day 4 so the item can go back on sale.",
        "Do not threaten the buyer. Do not ask them to pay outside eBay. Keep every message inside eBay messages. This keeps a clear record if there is ever a dispute.",
        "If the buyer asks for more time, you decide. If you agree, write it down in the message thread. Remember that you can only cancel within 30 days of the buyer's commitment if you want the item to be relisted. Do not wait until the last day.",
      ],
    },
    {
      heading: "5. The automatic setting: let eBay cancel for you",
      paragraphs: [
        "If you sell many items, cancelling by hand wastes time. eBay offers a setting called Preferences for items awaiting payment. It sits in your selling preferences.",
        "When it is on, eBay cancels unpaid orders after 4 or more calendar days. You can also exclude certain buyers, for example a regular customer who always pays a day late. The setting can relist single-quantity items straight away too.",
      ],
      bullets: [
        "It only works with eBay checkout. If you accept cash on delivery, cheques or money orders, you must remove those payment methods from the listings first.",
        "It cannot be used for vehicle listings on eBay Motors. Cancel those by hand in Seller Hub or My eBay.",
        "It is a good fit for low-cost, high-volume items where one message per buyer is not worth your time.",
        "It is a poor fit for high-value items where you may want to call the buyer first.",
      ],
    },
    {
      heading: "6. What happens to your fees",
      paragraphs: [
        "This is the question most sellers care about most. The honest answer is: the pages we read point to a fee credit but do not give the full rules, so check your own account.",
        "Here is what we could verify. On eBay.com, the cancel-order help page says that after a refund is issued you may be eligible for a fee credit under eBay's fee credits policy. eBay's developer guide for unpaid items says a seller who cancels because payment was never received can get a credit for the final value fee.",
        "We could not confirm the exact timing or whether the per-order fee is credited as well. So do not assume. After you cancel, open your fee statement or your Seller Hub payments view and look for a credit line. If it is missing after a few days, contact eBay and quote the order number.",
        "A simple habit helps. When you cancel, write the order number in a notes file with the date. Later you can match it to a credit. This is also useful at tax time.",
      ],
    },
    {
      heading: "7. A worked example: what a non-paying buyer costs you",
      paragraphs: [
        "Let us put numbers on it. These use the standard eBay.com rates: 13.6% of the total sale amount, plus $0.40 per order for orders over $10. They are only an example. Check your own category.",
        "Say you list an item at $35 total, with shipping included. If it sold and was paid, the fees would be $4.76 plus $0.40, which is $5.16. You would keep $29.84 before your own costs.",
        "Now say the buyer never pays. No money comes in. You cancel after day 4 and the item is relisted. If the fee credit is applied, you pay nothing for that sale. If it is not applied, you could be out $5.16 until you ask for the credit.",
        "The real cost is time and delay. The item sat in a sold state for at least 4 days and could not sell to someone else. If your item is seasonal, that delay can matter more than the fee. That is a good reason to message early and use the automatic setting.",
      ],
    },
    {
      heading: "8. What happens to the buyer",
      paragraphs: [
        "eBay says the consequences for buyers grow with the number of unpaid items on the account. The policy page does not list strike counts or exact lengths, so we will not guess them.",
        "What it does say is that restrictions can include limits on buying, bidding and making offers. They can extend to linked accounts. Unpaid items can also be reviewed with other behaviour under eBay's abusive buyer policy.",
        "You do not need to do anything to get this protection. The policy says no settings or action are needed. You also should not contact the buyer about restrictions. eBay applies them, not you.",
        "Buyers can appeal an unpaid cancellation record. eBay lists valid reasons such as account takeover, a system bug, a family emergency, a first-time unpaid cancellation, or a seller who agreed to a later payment date or changed the terms. Forgetting to pay, bidding on many similar items, and not having enough funds are not valid reasons.",
        "This matters for you in one way. If you agree to wait, say so in writing. If you later cancel after promising more time, the buyer may use that message to win an appeal.",
      ],
    },
    {
      heading: "9. Mistakes that cause trouble",
      paragraphs: [
        "Most problems with unpaid items come from small errors. Here are the ones we would watch for.",
      ],
      bullets: [
        "Cancelling too early. The Buyer hasn't paid reason is only available after 4 full calendar days. Do not pick a different reason to get around this.",
        "Using the wrong reason. If you are out of stock, pick that reason honestly. eBay's page says an out-of-stock cancellation can create a transaction defect that affects your seller level.",
        "Waiting too long. After 30 days the item may not be able to relist the usual way.",
        "Moving the conversation off eBay. Keep messages inside eBay.",
        "Accepting odd payment methods. The automatic setting does not work with cash on delivery, cheques or money orders.",
        "Ignoring the fee credit. Check your statement. Do not assume.",
        "Treating a buyer's change of mind as non-payment. If a buyer asks to cancel, there is a separate path. Section 11 covers it.",
      ],
    },
    {
      heading: "10. The old unpaid item case process and where it still shows up",
      paragraphs: [
        "Many guides online describe opening a case, waiting a set number of days, then closing it to get your fees back. One older eBay Australia page we read described a case that could be opened as early as 4 days after the sale and kept open for up to 36 days. We could not confirm that this is still the current process there.",
        "The reason this matters is simple. If you follow an old guide, you may look for a button that no longer exists. Always check the current help page for your own eBay site, and then check what your Seller Hub screen shows.",
        "A good rule: if a guide gives dates and day counts that do not match your screen, trust your screen and the eBay help page for your country.",
        "Use the official help pages listed in the sources at the bottom of this guide as your starting point.",
      ],
    },
    {
      heading: "11. When the buyer asks you to cancel",
      paragraphs: [
        "Sometimes the buyer writes first. They say they bought by mistake, or the address is wrong, or they found it cheaper. eBay has a cancel request flow for this.",
        "The cancel-order page says that if a buyer requests a cancellation, you have 3 calendar days to approve or decline. If you do not respond, the request closes. For an unpaid order, the order is then cancelled automatically. For a paid order, you must fulfil it.",
        "You do not have to accept cancellation requests sent through messages. Ask the buyer to use the proper request button so everything is recorded.",
        "Remember that the buyer's cancel request on an unpaid order can also count on the buyer's side as an unpaid item. The policy page says orders you cancel at the buyer's request before payment also count as unpaid items.",
      ],
    },
    {
      heading: "12. Other common eBay seller problems and the fix",
      paragraphs: [
        "Unpaid items are only one issue. Here are the other problems new sellers meet most, with the facts we verified. Each one is short on purpose.",
      ],
      subsections: [
        {
          heading: "A return request arrives",
          paragraphs: [
            "On eBay.com you have 3 business days to respond to a return request. If it is not resolved, either side can ask eBay to step in, and eBay normally replies within 48 hours.",
            "If the item is damaged, wrong or not as described, eBay says you generally need to accept the return, and you cover return shipping. For change-of-mind returns, your listing's return policy decides.",
            "Once you agree or receive the item, you should refund within 2 business days or eBay may refund automatically. Use our return cost calculator to see how returns eat your profit.",
          ],
        },
        {
          heading: "Your seller level drops",
          paragraphs: [
            "eBay checks your seller level monthly, on the 20th. The levels are Top Rated, Above Standard and Below Standard. For Above Standard, the transaction defect rate must be up to 2%, and cases closed without your resolution must be 2 or 0.3% of transactions, whichever is higher.",
            "Below Standard can mean lower search ranking, no Promoted Listings, possible payment holds, and possibly higher final value fees from the next month. Cases can be appealed within 30 days of eBay's decision. The fix is to find which defects you had and stop them: late tracking, out-of-stock cancellations and unresolved cases are the usual causes.",
          ],
        },
        {
          heading: "Your payout is held",
          paragraphs: [
            "eBay.com lists reasons for a payout hold: registration discrepancies, compliance reasons, unusual performance activity, an invalid payment method, or an unverifiable tax form. A Blocked status can mean a hold. eBay tells you with a banner, email or message.",
            "Check that your name and bank details match your eBay account. Then follow the prompt in your Payments tab.",
          ],
        },
        {
          heading: "You hit your selling limit",
          paragraphs: [
            "eBay Canada's help page says active and sold listings count toward a monthly limit, and that eBay reviews limits monthly. You can see yours in the Monthly limits section of the Seller Hub Overview page, and request an increase through the link eBay sends when you near the limit. Strong performance helps. Other eBay sites may word this differently, so check your own help page.",
          ],
        },
      ],
    },
    {
      heading: "13. How to stop unpaid items before they happen",
      paragraphs: [
        "You cannot prevent every unpaid item. You can lower the number. These steps cost nothing.",
      ],
      bullets: [
        "Write a clear title and photos so buyers know what they are getting. Fewer surprises mean fewer buyers who walk away.",
        "State the shipping cost clearly. A buyer who is shocked by shipping at checkout may never pay.",
        "Use combined invoices only when they help. They change the 4-day count.",
        "Switch on the automatic cancel setting if you sell many low-value items.",
        "Check your listing's payment options. Remove any method that stops you from using the automatic setting.",
        "Keep a simple log of cancelled orders so you can spot a buyer who keeps doing this.",
        "Price with fees in mind, so one lost sale does not wipe out a week of profit. Our fee calculator and break-even calculator can help.",
      ],
    },
    {
      heading: "14. Three short stories: what to do in each case",
      paragraphs: [
        "Facts are easier to use when you see them in a story. These are made-up examples to show the steps. They are not real sales data.",
      ],
      subsections: [
        {
          heading: "Story one: the silent auction winner",
          paragraphs: [
            "Your auction ends on a Monday. The winner does not pay. eBay sends reminders at 24 and 48 hours. On Thursday you send one friendly message. You hear nothing. On Friday the 4 calendar days have passed, so you open Orders, choose Cancel order and pick Buyer hasn't paid. You then offer the item to the next highest bidder as a second chance offer.",
          ],
        },
        {
          heading: "Story two: the buyer who is slow but honest",
          paragraphs: [
            "A Buy It Now buyer writes on day 3. They are away and will pay on day 6. You agree and write it in the message thread. You do not cancel on day 4. The buyer pays on day 6 and the sale goes ahead. You kept the sale and you have a record of the deal. This is why a written note matters.",
          ],
        },
        {
          heading: "Story three: the buyer who wants out",
          paragraphs: [
            "A buyer sends a cancel request an hour after buying, because they found a cheaper one. The order is unpaid. You have 3 calendar days to approve or decline. If you approve, you can relist. If you do not answer, the request closes and the unpaid order is cancelled automatically. In both cases, make sure the item is live again so you do not lose days of selling time.",
          ],
        },
        {
          heading: "What the three stories have in common",
          paragraphs: [
            "In each one, you acted from the facts on the page, kept messages inside eBay, and put the item back on sale quickly. That is the whole skill. Speed matters because every day an item sits in a dead sale is a day another buyer cannot find it. For a simple view of what one lost sale costs you, enter your item price into the fee calculator and the break-even calculator, then compare it to a normal month.",
          ],
        },
      ],
    },
    {
      heading: "15. A one-page checklist you can copy",
      paragraphs: [
        "Print this or save it as a note. Run through it every time a sale goes unpaid.",
      ],
      bullets: [
        "Day 0: Sale made. Note the order number.",
        "Day 1 to 2: eBay sends reminders. You do nothing.",
        "Day 3: Send one short, friendly message if you wish.",
        "Day 4 or later: Orders, More actions, Cancel order, Buyer hasn't paid, Submit.",
        "Within 30 days of the sale: finish the cancellation so the item can relist.",
        "After cancelling: relist or send a second chance offer for auctions.",
        "Within a week: check for the fee credit on your statement.",
        "If the credit is missing: contact eBay with the order number.",
        "Every month: check your seller level so unpaid items and cancellations do not hurt you.",
      ],
    },
    {
      heading: "16. Frequently asked questions",
      paragraphs: [
        "How long does a buyer have to pay on eBay? eBay's unpaid item policy says buyers must pay within 4 calendar days of committing to buy.",
        "When can I cancel for non-payment? After 4 or more calendar days. The Buyer hasn't paid reason appears after 4 full calendar days, and you should cancel within 30 days of the buyer's commitment.",
        "Do I still pay fees if the buyer never pays? Not necessarily. eBay's pages say you may be eligible for a fee credit after cancelling. Check your statement, because we could not confirm every rule.",
        "Does a cancelled unpaid order hurt my seller level? The cancel-order page says that when you cancel because the buyer did not pay, your seller standards are not affected. Cancelling because you are out of stock can cause a defect.",
        "What happens to the buyer's feedback? It is removed when you cancel for non-payment, according to eBay's help pages.",
        "Can I relist the item? Yes. A single-quantity Buy It Now item relists automatically unless you turn that off. For auctions you can send a second chance offer to the next highest bidder.",
        "Can I cancel automatically? Yes. Turn on Preferences for items awaiting payment. It cancels after 4 or more calendar days, and it works only with eBay checkout.",
        "Is there still a separate unpaid item case? Many older guides describe one. The current help pages we checked describe the Cancel order route. If your account shows a case screen, follow it and check your country's help page.",
      ],
    },
  ],
  tools: [
    { label: "eBay fee calculator", href: "/free-tools/ebay-fee-calculator" },
    { label: "eBay return cost calculator", href: "/free-tools/ebay-return-cost-calculator" },
    { label: "Break-even calculator", href: "/free-tools/ebay-break-even-calculator" },
  ],
  sources: [
    { label: "eBay.com: Resolving unpaid items", url: "https://www.ebay.com/help/selling/getting-paid/resolving-unpaid-items?id=4137", checkedAt: "2026-12-22" },
    { label: "eBay.com: Unpaid item policy", url: "https://www.ebay.com/help/policies/payment-policies/unpaid-item-policy?id=4271", checkedAt: "2026-12-22" },
    { label: "eBay.com: Cancel an order", url: "https://www.ebay.com/help/selling/getting-paid/cancel-transaction?id=4136", checkedAt: "2026-12-22" },
    { label: "eBay UK: Buyer hasn't paid", url: "https://www.ebay.co.uk/help/selling/selling-getting-paid/buyer-hasnt-paid-open-unpaid-item-case?id=4137", checkedAt: "2026-12-22" },
    { label: "eBay.com: Appealing an unpaid item", url: "https://www.ebay.com/help/buying/resolving-issues-sellers/appealing-unpaid-item?id=4357", checkedAt: "2026-12-22" },
    { label: "eBay.com: Seller standards policy", url: "https://www.ebay.com/help/policies/selling-policies/seller-standards-policy?id=4347", checkedAt: "2026-12-22" },
    { label: "eBay.com: Handling return requests as a seller", url: "https://www.ebay.com/help/selling/managing-returns-refunds/handle-return-request-seller?id=4115", checkedAt: "2026-12-22" },
    { label: "eBay.com: Getting paid for items you've sold", url: "https://www.ebay.com/help/selling/getting-paid/payouts-work-managed-payments-sellers?id=4814", checkedAt: "2026-12-22" },
    { label: "eBay Canada: Selling limits", url: "https://www.ebay.ca/help/selling/listings/selling-limits?id=4107", checkedAt: "2026-12-22" },
    { label: "eBay Developers: Unpaid items", url: "https://developer.ebay.com/api-docs/user-guides/static/trading-user-guide/seller-issues-unpaid.html", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
