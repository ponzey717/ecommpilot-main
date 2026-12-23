import type { GrowthGuide } from "@/content/growth-guides";

// Facts: eBay.com and eBay.co.uk account restriction help pages, eBay Selling practices policy, seller standards policy, multiple accounts page, checked 22 December 2026.
// eBay does not publish appeal timelines or a formal appeal form on the pages we read, so this guide gives none.
export const guide: GrowthGuide = {
  slug: "ebay-account-suspended",
  title: "eBay Account Suspended? Reasons and How to Get It Back",
  description: "eBay account suspended or restricted? Learn the common reasons, the exact steps to take first, what happens to your money, and how to avoid a second suspension.",
  primaryKeyword: "ebay account suspended",
  region: "US, UK and Australia",
  status: "published",
  datePublished: "2027-01-23T06:00:00Z",
  dateModified: "2026-12-22",
  topic: "Fix a problem",
  readingMinutes: 19,
  lead: "If your eBay account is suspended or restricted, do not panic and do not open a new account. First read the message in My eBay Messages. It tells you why and what to do. Many cases, such as unpaid fees or a refund you owe, end with a one-time payment. This guide gives you the steps, in order.",
  introSummary: "An eBay account is suspended or restricted for reasons such as unpaid selling costs, a refund eBay paid a buyer, policy violations, unverified account information or suspected hacking. Read your eBay Messages first, follow the steps in the notice, pay any one-time amount owed, and do not relist removed items or open a new account.",
  processFlowTitle: "What to do when eBay suspends you",
  processFlow: ["Read My eBay Messages", "Find the cause", "Fix or pay", "Send what eBay asks", "Contact eBay", "Prevent a repeat"],
  sections: [
    {
      heading: "1. Suspended, restricted, blocked: what the words mean",
      paragraphs: [
        "People use many words for the same shock: suspended, restricted, blocked, banned. eBay's help page for this is called Account restrictions and suspensions. It does not give a strict dictionary of each word, so we will not pretend it does.",
        "What matters is what you can no longer do, and what eBay needs from you. Depending on the reason, eBay says an account may be unable to bid, buy, sell, leave feedback, create or revise listings, contact bidders, reply to messages or update personal information.",
        "Some restrictions are temporary and some are indefinite. eBay's help page says that a first policy violation is usually not an indefinite suspension, and that repeated violations after a warning or a temporary restriction may lead to one. That one point should shape how you behave: do not make a bad situation worse.",
        "This guide covers eBay.com first, with UK notes where eBay's pages differ. It is general information from eBay's own help pages, not legal advice. Your notice in My eBay is the final word for your account.",
      ],
    },
    {
      heading: "2. The first ten minutes: five things to do",
      paragraphs: [
        "Do these in order. They follow the steps in eBay's help pages.",
      ],
      bullets: [
        "Open My eBay Messages and find the eBay notice. eBay says the email explaining the reason appears in your Messages. If an email that claims to be from eBay is not in your Messages, it did not come from eBay.",
        "Read the whole notice. Write down the reason, the date and the exact action eBay asks you to take.",
        "Do not relist removed items. eBay warns that relisting without following Customer Support's recommendations can lead to an indefinite suspension.",
        "Do not open a new account right away. eBay tracks account information across accounts to protect against fraud, and its multiple accounts page says you cannot open a new account if your account is suspended.",
        "Do not click links in emails or texts that say your account is suspended. Fake restriction emails exist. Go to eBay directly and look in Messages.",
      ],
    },
    {
      heading: "3. Why eBay suspends or restricts seller accounts",
      paragraphs: [
        "eBay's help pages list the main reasons. The list is short, which is good news: most cases fit one of them.",
      ],
      table: {
        caption: "Reasons for a restriction and the usual fix (from eBay's help pages)",
        headers: ["Reason", "What it means", "Usual fix"],
        rows: [
          ["Unpaid selling costs", "You owe eBay fees", "Make a one-time payment"],
          ["Refund you must reimburse", "eBay refunded a buyer and needs the money from you", "Make a one-time payment"],
          ["Buyer issue or missing tracking", "A case needs your action, or tracking needs uploading", "Resolve the case or upload tracking"],
          ["Policy violation", "You broke an eBay rule", "Follow the steps in the notice; edit listings or send information"],
          ["Unverified account information", "eBay could not verify your details", "Send the information or documents eBay asks for"],
          ["Payment method needs updating", "The card or bank on file needs attention", "Update the payment method"],
          ["Suspected third-party access", "Someone else may have used your account", "Follow eBay's account security steps"],
        ],
      },
      subsections: [
        {
          heading: "The money reasons are the easiest to fix",
          paragraphs: [
            "eBay says that for unpaid selling costs or a refund you must reimburse, most cases can be settled with a one-time payment. You make it under Payments in My eBay or in Seller Hub. On the main eBay account page, there is also a One-time payment link beside the payment method for seller fees. Your account is reinstated once eBay receives the payment.",
            "If eBay does not manage your payments, you may also need to complete seller registration.",
          ],
        },
        {
          heading: "The policy reasons need more care",
          paragraphs: [
            "A policy violation is more serious. A first one may end with a warning, but repeats can lead to a long suspension. The next section lists behaviors eBay names in its Selling practices policy, so you can see where sellers go wrong.",
          ],
        },
      ],
    },
    {
      heading: "4. Behaviors that eBay's Selling practices policy forbids",
      paragraphs: [
        "The policy lists things sellers must not do. We picked the ones that matter most to new sellers and dropshippers. This is not the whole policy, so read it in full on eBay.",
      ],
      bullets: [
        "Uploading tracking that is not valid or not tied to the transaction.",
        "Uploading tracking after the handling time promised in the listing.",
        "Using a shipping service below the one the buyer selected, or a method slower than the slowest one in your listing.",
        "Listing items you do not have in inventory, or without an agreement with a third party to fulfil them.",
        "Using a stock photo for used, refurbished or flawed items.",
        "Adding or changing return terms after a purchase.",
        "Cancelling an order more than 30 days after the sale, using a process outside My eBay or Seller Hub, or choosing a false cancellation reason to avoid a defect or remove feedback.",
        "Adding shipping, handling or packaging charges for a destination where you offered free shipping.",
        "Giving an inaccurate or misleading item location.",
        "Coordinating prices with other sellers.",
        "Using offensive language or inappropriate images with any member.",
      ],
      subsections: [
        {
          heading: "What eBay may do if you break these rules",
          paragraphs: [
            "The policy does not give a penalty chart. It says eBay may remove the listing or other content, issue a warning, restrict your activity or suspend the account. It also says eBay may be legally required to act. So treat every warning as the last friendly step.",
          ],
        },
      ],
    },
    {
      heading: "5. Performance can restrict you too",
      paragraphs: [
        "Not every restriction is a rule break. Poor results can also cost you. If your seller level is Below Standard after eBay's monthly check, it can lower your selling limits, block Promoted Listings, rank your items lower and hold order funds until tracking shows the item is on its way. After an extended time Below Standard, eBay may downgrade your Store to Basic or restrict selling, including on related or new accounts.",
        "Below Standard means defects above 2% of transactions involving more than 4 different buyers, or cases closed without seller resolution above both 2 cases and 0.3% of transactions. eBay checks on the 20th of each month. The check period is the past 3 months if you had more than 400 transactions in that time, and the past 12 months otherwise.",
        "The practical lesson is to watch your Seller Dashboard. It shows your level today and the level you would get if eBay checked you today. Act on a rising defect count early, before the check.",
        "Our guide to Top Rated Seller explains how these numbers work in detail.",
      ],
    },
    {
      heading: "6. Step-by-step: how to get reinstated",
      paragraphs: [
        "eBay's pages describe reinstatement as doing what the notice says. There is no single form for every case. Use this path, which follows eBay's help pages.",
      ],
      subsections: [
        {
          heading: "Step 1: Identify the exact reason",
          paragraphs: [
            "Match your notice to the table in section 3. If the notice is vague, reread it slowly. Look for the words unpaid, refund, tracking, verify, policy or security. Each one points to a different path.",
          ],
        },
        {
          heading: "Step 2: Settle any money owed",
          paragraphs: [
            "If the reason is fees or a refund, make the one-time payment first. It is the fastest fix and can stop the problem the same day eBay receives the money. Keep the confirmation.",
          ],
        },
        {
          heading: "Step 3: Do what the notice asks",
          paragraphs: [
            "This may be waiting out a temporary suspension, editing your listings or sending information. Do exactly that and nothing more. Do not make changes the notice did not ask for, and do not relist removed items.",
          ],
        },
        {
          heading: "Step 4: Send documents in the right place",
          paragraphs: [
            "If eBay asks for documents, send them through My eBay Messages. eBay may ask for proof of identity, proof of address or proof relating to merchandise. The page does not list exact document types, so send what the notice names. Use clear, full-page photos or scans. Make sure names and addresses match your account.",
          ],
        },
        {
          heading: "Step 5: Contact eBay if the notice is not enough",
          paragraphs: [
            "eBay's help page does not describe a formal appeal form or give response times. It advises contacting eBay, explaining what went wrong and showing that you will follow the rules. Write a short, calm message. A good one has four parts: what happened, what you fixed, what you will do differently, and what you are asking for.",
          ],
        },
        {
          heading: "Step 6: Check what comes back after reinstatement",
          paragraphs: [
            "After reinstatement, eBay says you can leave feedback for transactions completed in the previous 30 days. Check your listings, because eBay may have ended some early, and listing fees can be forfeited depending on the case. Then watch your payouts, as explained in section 8.",
          ],
        },
      ],
    },
    {
      heading: "7. How to write a message to eBay that helps your case",
      paragraphs: [
        "Your message is often the only thing a person at eBay reads. Make it easy to read and easy to act on.",
        "Keep it under 200 words. Start with your user ID and the date of the notice. Say in one sentence what eBay told you. Say in one or two sentences what caused it, in your words, without blaming others. Say what you changed. Say what you now do to prevent a repeat. End with a clear request, for example please review my account.",
        "Here is an outline in plain words. Hello, my user ID is [ID]. On [date] I received a notice about [reason]. This happened because [honest cause]. I have [fixed the listing, paid the amount, uploaded the tracking]. From now on I will [specific habit]. Please review my account and let me know if you need anything else. Thank you.",
        "Do not threaten, plead or write in capital letters. Do not send ten messages in an hour. Do not attach a long story. Every extra paragraph makes it harder for the reader to find your fix.",
      ],
    },
    {
      heading: "8. What happens to your money and listings",
      paragraphs: [
        "Sellers worry most about money. eBay's pages give a clear picture, although not every number.",
        "While you are restricted, seller payouts may be held until the restriction is lifted. eBay may end your listings early, and listing fees can be forfeited. Whether you get fee credits depends on the situation and on prior violations.",
        "After a suspension or restriction ends, eBay's payment hold page says holds last for 30 days after the restriction lifts. During that time, funds are released 24 hours after delivery for tracked orders, or 31 days after payment for untracked ones. Former fast-funds sellers get 2 days after delivery or 14 days after payment.",
        "Held funds can also be used to refund a buyer on the same transaction, so a refund you owe may be settled from money that is already held.",
        "What should you do? Ship with tracking, upload it on time and answer buyers fast. Those habits shorten the hold. Our payout guide explains each hold in detail.",
      ],
      table: {
        caption: "Money and listing effects of a restriction (from eBay's pages)",
        headers: ["Item", "What eBay says"],
        rows: [
          ["Payouts", "May be held until the restriction is lifted"],
          ["Listings", "May be ended early; listing fees can be forfeited"],
          ["Fee credits", "Depend on the situation and on prior violations"],
          ["Feedback after reinstatement", "You can leave feedback for transactions completed in the previous 30 days"],
          ["Holds after a restriction", "Last 30 days after the restriction lifts"],
        ],
      },
    },
    {
      heading: "9. Can I open a second account?",
      paragraphs: [
        "Short answer: not to escape a suspension. eBay's multiple accounts page says you may register more than one account for legitimate reasons, such as separate accounts for buying and selling, for different product lines or for different international eBay sites. But opening new accounts to avoid buying or selling restrictions or other policy consequences is not allowed.",
        "The page also lists risks. You cannot open a new account if your account is suspended. Accounts can never be merged. A violation can restrict all of your accounts, not just one. If one account drops to Below Standard, others may be affected. If one account is suspended, a second may also be restricted.",
        "The possible consequences include ending listings and transactions, lower search placement, restricted buying or selling, forfeited fees, loss of protections, removed feedback and suspension.",
        "If you already run two accounts for a good reason, keep each one clean, use a different email address for each, and never bid on your own items.",
      ],
    },
    {
      heading: "10. If your account was hacked",
      paragraphs: [
        "A restriction can come from suspected third-party access. eBay says it may place a temporary hold on an account if someone else may have used it, for safety. It links to a separate help article for that case.",
        "Signs of a hacked account include listings you did not create, messages you did not send, changed payout details and login alerts from places you have not been. If you see them, change your password at once from a safe device, and turn on two-step verification if your account offers it. Then follow the steps in eBay's security article and in your Messages.",
        "Make sure your email account is secure too. If a thief controls your email, they can control your eBay account. Check for forwarding rules you did not set.",
        "Be careful with fake help. Be wary of anyone who offers to get your account back for a fee. Use eBay's own channels, and check that any notice appears in your My eBay Messages.",
      ],
    },
    {
      heading: "11. Why did eBay suspend me for no reason?",
      paragraphs: [
        "Sellers often say there was no reason. There is always a reason in the notice, even when it feels wrong. Use this checklist to find it.",
      ],
      bullets: [
        "Money: do you owe fees, a refund or an unpaid invoice? Is your card expired or declined?",
        "Verification: did eBay ask for ID, address or business details that you have not sent?",
        "Tracking: did you upload tracking late, upload a number that does not match, or miss uploading it?",
        "Cancellations: did you cancel many orders for stock reasons?",
        "Listings: did you list items you do not hold, use copied photos or use brand names wrongly?",
        "Buyer cases: did cases close without your reply?",
        "Security: could someone else have signed in to your account?",
        "Related accounts: does another account of yours have a restriction?",
      ],
    },
    {
      heading: "12. Dropshipping habits that trigger suspensions",
      paragraphs: [
        "Dropshippers face a few special risks. None are unique to dropshipping, but the model makes them easy to hit.",
        "The first is listing items you do not hold. The Selling practices policy forbids listing items you do not have in inventory unless you have an agreement with a third party to fulfil them. A supplier arrangement can count as that, but you must really have it and it must really work. Keep proof of your supplier agreement.",
        "The second is shipping method and speed. The policy forbids using a shipping service below the one the buyer selected, and a method slower than the slowest one in your listing. If your supplier ships slowly, your listing must say so honestly.",
        "The third is tracking. The policy forbids uploading tracking that is not valid or not tied to the transaction, and uploading it after the handling window promised in the listing. If your supplier provides a tracking number late, your order is late too.",
        "The fourth is cancellations. If a supplier runs out of stock, the cancellation counts as an unexpected seller cancellation, which is a transaction defect. The policy also forbids a false cancellation reason. Choose the true reason and keep stock accurate.",
        "The fifth is intellectual property. Copied supplier photos and brand names in titles lead to reports. Our VeRO guide covers that in detail.",
        "Use the dropshipping profit calculator to make sure your pricing leaves room for refunds. A tight margin makes it tempting to cut corners, and cutting corners is how accounts get restricted.",
      ],
    },
    {
      heading: "13. How to prevent a second suspension",
      paragraphs: [
        "Reinstatement is only half the job. The other half is a routine that keeps the problem away. Build these habits into your week.",
      ],
      bullets: [
        "Read My eBay Messages daily. eBay posts notices there first.",
        "Check your Seller Dashboard weekly for your level and your projected level.",
        "Upload tracking the same day you have it, and confirm it is valid.",
        "Reply to buyers within a day and settle problems before they become cases.",
        "Keep your payment method and account details current.",
        "Keep a stock check in your supplier process, to avoid cancellations.",
        "Audit your listings for copied photos and brand names every month.",
        "Keep a written log of every notice, fix and date.",
        "Protect your login. Use a strong, unique password and a secure email.",
      ],
    },
    {
      heading: "14. Mistakes that make things worse",
      paragraphs: [
        "These actions turn a fixable problem into a long one.",
      ],
      bullets: [
        "Opening a new account at once. eBay tracks account information and may restrict it.",
        "Relisting removed items without following Customer Support's advice.",
        "Clicking a link in a restriction email that is not in your Messages.",
        "Paying a stranger to reinstate your account.",
        "Sending angry or very long messages.",
        "Sending documents that are blurry, cropped or do not match your account name.",
        "Ignoring a small unpaid balance until it grows into a restriction.",
        "Changing many account details at once while the account is under review.",
      ],
    },
    {
      heading: "15. UK and Australia notes",
      paragraphs: [
        "The eBay.co.uk page lists the same group of reasons as the US page: selling costs owed, a refund to reimburse, a buyer issue or tracking to upload, a rule broken, unverified account information and suspected third-party access. It says the same email goes to your registered address as appears in Messages, and that your account is reinstated once eBay receives a one-time payment where the cause is money.",
        "We did not read a separate Australian page for account restrictions, so check eBay.com.au's help pages if you sell there. The seller standards figures for Top Rated, Above Standard and Below Standard on the UK and Australian pages follow the same monthly pattern as the US, with evaluations on the 20th.",
        "Whichever site you use, rely on the notice in your own My eBay Messages. It is specific to your account and your site.",
      ],
    },
    {
      heading: "16. Restriction, selling limit or payout hold: tell them apart",
      paragraphs: [
        "Three different problems look alike on a worried day. Each has its own fix, so name the right one first.",
      ],
      table: {
        caption: "Three problems that feel the same",
        headers: ["Problem", "What you see", "Where to read about it"],
        rows: [
          ["Account restriction or suspension", "A notice in Messages; you cannot list, sell or reply", "This guide"],
          ["Selling limit", "A message that you are near or at your monthly limit; extra listings may be ended", "Our selling limits guide"],
          ["Payout or transaction hold", "Funds show as On hold in the Payments tab; you can still sell", "Our payout guide"],
        ],
      },
      subsections: [
        {
          heading: "Why it matters",
          paragraphs: [
            "If you only have a selling limit, a restriction fix will not help. If you only have a payout hold, you do not need to send documents to eBay. Reading the right notice saves days.",
            "Look in Seller Hub first. The Overview tab shows your monthly limits and your seller level. The Payments tab shows holds. Your My eBay Messages show restrictions and suspensions. Check all three before you act.",
          ],
        },
      ],
    },
    {
      heading: "17. Four worked scenarios",
      paragraphs: [
        "These are made-up examples that show how to think. They are not eBay cases. The right answer for your account is in your own notice.",
      ],
      subsections: [
        {
          heading: "Scenario A: unpaid fees",
          paragraphs: [
            "A seller's card on file expired. A fee invoice failed. A few days later, the account is restricted. The notice says selling costs are unpaid.",
            "Fix: update the payment method, then make the one-time payment under Payments in My eBay or Seller Hub. eBay says the account is reinstated once it receives the payment. Then check listings, because some may have been ended.",
          ],
        },
        {
          heading: "Scenario B: a refund eBay paid out",
          paragraphs: [
            "A buyer's item never arrived. eBay refunded the buyer and asked the seller to reimburse the amount. The seller missed the message. The account was restricted.",
            "Fix: read the notice, pay the amount owed with a one-time payment and keep the receipt. Next time, answer buyers early, so eBay does not have to step in.",
          ],
        },
        {
          heading: "Scenario C: tracking and handling time",
          paragraphs: [
            "A dropshipper promised two-day handling. The supplier shipped after six days and sent a tracking number late. Several buyers opened cases, and the account was restricted for performance and policy reasons.",
            "Fix: follow the notice, resolve open cases with refunds where needed, and change the listings so the handling time is true. Choose suppliers by dispatch speed, not only by price. Do not upload a tracking number that is not tied to the order.",
          ],
        },
        {
          heading: "Scenario D: documents requested",
          paragraphs: [
            "A seller receives a notice that eBay could not verify account information. It asks for proof of identity and address.",
            "Fix: send clear scans through My eBay Messages, make sure the name and address match the account and reply only in that thread. Do not open a new account while waiting.",
          ],
        },
      ],
    },
    {
      heading: "18. Prepare a file before you contact eBay",
      paragraphs: [
        "Having facts ready makes your message stronger and saves time. Build a small folder with these items.",
      ],
      table: {
        caption: "What to gather before you write to eBay",
        headers: ["Item", "Why it helps"],
        rows: [
          ["The notice and its date", "Shows exactly what eBay said"],
          ["Order numbers involved", "Lets you point to the transactions"],
          ["Tracking numbers and carrier pages", "Proves shipping"],
          ["Buyer messages and your replies", "Shows you responded"],
          ["Supplier agreement or invoices", "Shows you can fulfil what you list"],
          ["Proof of payment for any one-time payment", "Shows the money issue is settled"],
          ["Scans of ID or address, if requested", "Speeds verification"],
          ["A short note of what you changed", "Shows you fixed the cause"],
        ],
      },
    },
    {
      heading: "19. Frequently asked questions",
      paragraphs: [
        "Why is my eBay account suspended? The common reasons on eBay's help pages are unpaid selling costs, a refund you must reimburse, a buyer issue or missing tracking, a policy violation, unverified account information and suspected third-party access. Your notice in My eBay Messages names the reason for your account.",
        "How do I get my eBay account reinstated? Open the notice in Messages and do what it asks. For unpaid fees or refunds, make a one-time payment under Payments in My eBay or Seller Hub, and your account is reinstated once eBay receives it. For other causes, edit listings, send the information eBay requests or wait out a temporary suspension.",
        "How long does an eBay suspension last? eBay's help pages do not give a standard length. A temporary suspension can be waited out. An indefinite suspension can follow repeated violations. Check your notice for your case.",
        "Can I make a new eBay account if mine is suspended? eBay says you cannot open a new account if your account is suspended, and that it tracks account information across accounts. Opening accounts to avoid restrictions is not allowed and can lead to more restrictions.",
        "Will I get my money if my eBay account is suspended? Seller payouts may be held until the restriction is lifted. After it is lifted, holds last for 30 days, with release timing based on delivery for tracked orders. Funds can also be used to refund a buyer on the same transaction.",
        "Is there an appeal form for a suspension? The help pages we read describe no formal form or timeline. They advise contacting eBay, explaining what went wrong and showing that you will follow the rules. Use the contact route named in your notice.",
        "What documents might eBay ask for? eBay says it may ask for proof of identity, proof of address or proof relating to merchandise. Send what the notice names, through My eBay Messages, in clear and complete scans.",
        "Is an email saying my account is suspended real? Check My eBay Messages. eBay says restriction emails appear there, and an email that is not in your Messages did not come from eBay. Do not click links in the suspicious email.",
      ],
    },
  ],
  tools: [
    { label: "eBay fee calculator", href: "/free-tools/ebay-fee-calculator" },
    { label: "eBay dropshipping profit calculator", href: "/free-tools/ebay-dropshipping-profit-calculator" },
    { label: "eBay return cost calculator", href: "/free-tools/ebay-return-cost-calculator" },
  ],
  sources: [
    { label: "Account restrictions and suspensions (eBay.com)", url: "https://www.ebay.com/help/account/account-holds-restrictions-suspensions/account-holds-restrictions-suspensions?id=4190", checkedAt: "2026-12-22" },
    { label: "Account restrictions and suspensions (eBay.co.uk)", url: "https://www.ebay.co.uk/help/account/account-holds-restrictions-suspensions/account-holds-restrictions-suspensions?id=4190", checkedAt: "2026-12-22" },
    { label: "What to do if my eBay seller account is blocked (eBay)", url: "https://export.ebay.com/en/first-steps/how-use-ebay-seller-account/what-do-if-my-ebay-seller-account-blocked/", checkedAt: "2026-12-22" },
    { label: "Selling practices policy (eBay.com)", url: "https://www.ebay.com/help/policies/selling-policies/selling-practices-policy?id=4346", checkedAt: "2026-12-22" },
    { label: "Seller levels and performance standards (eBay.com)", url: "https://www.ebay.com/help/selling/selling-seller-performance/seller-performance-standards?id=4347", checkedAt: "2026-12-22" },
    { label: "Multiple accounts (eBay)", url: "https://export.ebay.com/en/first-steps/how-use-ebay-seller-account/multiple-accounts/", checkedAt: "2026-12-22" },
    { label: "Payments on hold (eBay.com)", url: "https://www.ebay.com/help/selling/getting-paid/getting-paid-items-youve-sold/payments-hold-managed-payments-seller?id=4816", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
