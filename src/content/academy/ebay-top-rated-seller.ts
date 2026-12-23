import type { GrowthGuide } from "@/content/growth-guides";

// Facts: eBay.com, eBay.co.uk and eBay.com.au seller standards pages and the eBay.com Top Rated Seller Program page, checked 22 December 2026.
// Fee examples are plain arithmetic using the verified 13.6% final value fee and $0.40 per-order fee (orders above $10) for most categories.
export const guide: GrowthGuide = {
  slug: "ebay-top-rated-seller",
  title: "eBay Top Rated Seller: Requirements and How to Qualify",
  description: "eBay Top Rated Seller requirements in plain words: the numbers eBay checks, when it checks them, Top Rated Plus savings, and a step-by-step plan to qualify.",
  primaryKeyword: "ebay top rated seller",
  region: "US, UK and Australia",
  status: "published",
  datePublished: "2027-01-17T06:00:00Z",
  dateModified: "2026-12-22",
  topic: "Fix a problem",
  readingMinutes: 17,
  lead: "To become an eBay Top Rated Seller, you need an account that is at least 90 days old, at least 100 transactions and $1,000 in sales in the last 12 months, and very low problem rates. eBay checks you once a month. This guide lists every number, explains how each one is counted, and gives you a plan to get there and stay there.",
  introSummary: "An eBay Top Rated Seller is a seller who meets eBay's highest seller level. On eBay.com you need 90 days on eBay, 100 transactions and $1,000 in US sales over 12 months, a defect rate of 0.5% or less, few late shipments, and tracking on 95% of orders. eBay checks on the 20th of each month.",
  processFlowTitle: "How to reach Top Rated",
  processFlow: ["Check your dashboard", "Meet the sales minimums", "Fix defects and cases", "Ship and track on time", "Wait for the monthly check", "Keep your rates low"],
  sections: [
    {
      heading: "1. What Top Rated Seller means on eBay",
      paragraphs: [
        "eBay gives every seller one of three levels: Top Rated, Above Standard or Below Standard. Top Rated is the highest. eBay describes it as a level for sellers who beat its performance expectations, have a sales history and follow its other policies.",
        "Above Standard means you meet eBay's expectations. Below Standard means you fall under the minimum, and that can bring selling limits and higher fees. Most healthy sellers sit at Above Standard. Top Rated is the step above that.",
        "Only the Top Rated level is shown to other people. Buyers can see it in your feedback profile. They do not see the words Above Standard.",
        "There is a second, smaller idea that people mix up with it. It is called Top Rated Plus. Top Rated is a status for your account. Top Rated Plus is a seal on individual listings, and it needs extra work on handling time and returns. We explain it in section 5.",
        "This guide is for new sellers and dropshippers who want to know exactly what to do. We use the eBay.com numbers first, then show where the UK and Australian pages differ. eBay changes its rules, so use your own Seller Dashboard as the final word.",
      ],
    },
    {
      heading: "2. The eBay.com requirements, number by number",
      paragraphs: [
        "On eBay.com, you must meet all of the points below at the same time when eBay runs its check. Missing one is enough to stay at Above Standard.",
        "Two groups of numbers matter. The first group is selling activity: how long you have been on eBay and how much you have sold. The second group is performance: how often orders go wrong.",
      ],
      table: {
        caption: "Top Rated Seller requirements on eBay.com (checked 22 December 2026)",
        headers: ["Requirement", "What eBay asks for"],
        rows: [
          ["Account age", "Active for at least 90 days"],
          ["Sales activity", "At least 100 transactions and $1,000 in sales with US buyers in the last 12 months"],
          ["Transaction defect rate", "0.5% or less, from no more than 3 different buyers"],
          ["Cases closed without seller resolution", "No more than 2, or 0.3% of transactions"],
          ["Late shipments", "No more than 5, or 3% of transactions"],
          ["Tracking", "Tracking uploaded within your handling time and validated by the carrier on at least 95% of transactions"],
          ["Policy compliance", "You follow eBay's Selling practices policy"],
        ],
      },
      subsections: [
        {
          heading: "What the two sales numbers really mean",
          paragraphs: [
            "You need both 100 transactions and $1,000 in sales. Having one is not enough. A seller with 150 sales of cheap items that total $600 does not qualify yet. A seller with 20 expensive sales that total $3,000 does not qualify either.",
            "The sales must be with US buyers on eBay.com. If you sell mostly to other countries, those orders do not help you on this test. Check your own numbers in Seller Hub before you plan anything.",
          ],
        },
        {
          heading: "Why the wording 'or' matters",
          paragraphs: [
            "Several lines say a count or a percentage. For cases and for late shipments, eBay gives you a small fixed number of problem orders as a cushion. The cushion helps small sellers, because one bad order out of 100 is already a 1% rate.",
            "For defects, the page asks for a rate of 0.5% or less and no more than three different buyers. Read both parts. We cannot tell from the page exactly how they combine in every case, so open your dashboard and look at the status it shows you.",
          ],
        },
      ],
    },
    {
      heading: "3. UK and Australia: what is different",
      paragraphs: [
        "The UK and Australian pages use the same idea but not the same details. Always read the page for your own eBay site.",
        "On eBay.co.uk, the page lists the same account age (90 days), the same defect rate (0.5% or less from no more than 3 different buyers) and the same case limit (2, or 0.3% of transactions). Late deliveries must be no more than 5, or 3% of transactions. For sales, you need at least 100 transactions and £1,000 (€1,500) in sales in the last 12 months with UK and Irish buyers. The UK page also says you must be registered as a business seller on eBay.co.uk or eBay.ie. It does not list a separate tracking percentage.",
        "On eBay.com.au, the page lists 90 days, at least 100 transactions and AU $1,000 in sales in the last 12 months, a defect rate of 0.5% or less from no more than 3 buyers, and no more than 2 cases or 0.3% of transactions. For late shipments, it says no more than 5, or 5% of transactions. That is a different percentage from the US and UK pages, so do not copy the US figure.",
      ],
      table: {
        caption: "Top Rated Seller numbers by eBay site (checked 22 December 2026)",
        headers: ["Item", "eBay.com", "eBay.co.uk", "eBay.com.au"],
        rows: [
          ["Account age", "90 days", "90 days", "90 days"],
          ["Transactions in 12 months", "100 (US buyers)", "100 (UK and Irish buyers)", "100"],
          ["Sales in 12 months", "$1,000", "£1,000 (€1,500)", "AU $1,000"],
          ["Defect rate", "0.5% or less, 3 buyers max", "0.5% or less, 3 buyers max", "0.5% or less, 3 buyers max"],
          ["Cases without seller resolution", "2 or 0.3%", "2 or 0.3%", "2 or 0.3%"],
          ["Late shipments", "5 or 3%", "5 or 3%", "5 or 5%"],
          ["Tracking rate listed", "95% validated", "Not listed on the page", "Not listed on the page"],
          ["Business registration", "Not listed", "Required (business seller)", "Not listed"],
        ],
      },
    },
    {
      heading: "4. When eBay checks you, and which orders it counts", figure: { src: "/images/guides/ebay-seller-hub-performance.png", alt: "Seller Hub Performance summary with sales, selling costs and traffic and a side menu with Seller Level", caption: "The Performance tab in Seller Hub. Seller Level and Service metrics are in the side menu. Our own screenshot, December 2026. Your screen may look different by country and account." },
      paragraphs: [
        "eBay evaluates sellers on the 20th of each month. If you qualify, eBay upgrades you on the 1st of the following month. So there is a gap of about ten days between the check and the change. A good week on the 25th does not help you until the next check.",
        "The orders eBay looks at depend on your volume. If you had more than 400 transactions in the past three months, eBay looks at those three months. If you had 400 or fewer, it looks at the past 12 months.",
        "That rule has a big effect. A small seller is judged over a full year, so one bad month stays in the numbers for a long time. A busy seller is judged over three months, so problems clear faster, but a bad run hurts sooner.",
        "Only orders the buyer has paid for count. Each transaction can carry only one defect. As of 15 October 2026, eBay Live transactions are left out of these calculations.",
        "eBay also removes some problems for you. Defects from buyers who break the Abusive buyer policy are removed. Defects and late shipments caused by severe weather or carrier disruption can be removed. A late shipment does not count if tracking shows you shipped on time.",
      ],
      subsections: [
        {
          heading: "A simple calendar to plan around",
          paragraphs: [
            "Say you fix a problem on the 3rd of a month. The next check is on the 20th. If you pass, the upgrade shows on the 1st of the next month. That is about four weeks from your fix to the badge.",
            "Say you fix it on the 21st instead. You just missed the check, so you wait almost a month for the next one, and then wait for the 1st again. Time your fixes before the 20th when you can.",
          ],
        },
      ],
    },
    {
      heading: "5. Top Rated Plus: the seal and the fee discount",
      paragraphs: [
        "Top Rated Plus works at the listing level. To get the seal on a listing, you need to be Top Rated and also offer two things on that listing: same or one-business-day handling, and a free return period of 30 days or longer. You can offer these on some listings or on all of them.",
        "Qualifying listings get the Top Rated Plus seal in search results and in the listing. They also get a 10% discount on final value fees. The discount applies to the total sale amount, which includes shipping and tax. It does not apply to the per-order fee.",
        "The discount is for sellers who live in the country where they are Top Rated. For eBay.com, that means US residents. Real Estate, Specialty Services and local-pickup-only items are not eligible, and some categories have different return rules.",
        "The UK and Australian pages we read do not describe a Top Rated Plus discount. Only rely on this saving if your own eBay site's page says it exists.",
      ],
      subsections: [
        {
          heading: "What the 10% discount is worth: worked examples",
          paragraphs: [
            "The discount takes 10% off the percentage part of the fee. We use the eBay.com rate for most categories: 13.6% of the total sale amount, plus $0.40 per order for orders above $10. We assume free shipping and no buyer tax, so the total sale amount equals the item price. The $0.40 stays the same.",
            "The table shows the fee with and without the discount. The saving is small per order. It matters when you sell many items, and it matters most on expensive ones.",
          ],
        },
      ],
      table: {
        caption: "Final value fee with and without the Top Rated Plus discount (13.6% category, orders above $10)",
        headers: ["Sale price", "Normal fees", "Fees with 10% discount", "You save"],
        rows: [
          ["$20", "$3.12", "$2.85", "$0.27"],
          ["$50", "$7.20", "$6.52", "$0.68"],
          ["$100", "$14.00", "$12.64", "$1.36"],
          ["$250", "$34.40", "$31.00", "$3.40"],
        ],
      },
    },
    {
      heading: "6. What Top Rated actually gives you",
      paragraphs: [
        "On eBay.com, the Top Rated Seller Program page lists these benefits: better visibility in search results, extra seller protections, and eligibility for the Top Rated Plus seal.",
        "The protections are the most useful part for a new seller. If you offer returns of 30 days or longer, eBay may reimburse return shipping label costs up to $6 per return when a buyer makes a false item not as described claim. You can also deduct up to 50% of a refund when a returned item is used or damaged and has lost value.",
        "Compare that with Below Standard. Below Standard sellers can lose these protections. They cannot deduct from a refund for used or damaged returns. This is why the level matters even if you never look at the badge.",
        "We do not know how much extra search traffic Top Rated brings. eBay says it improves visibility, but it does not publish a number, and we will not invent one. Treat the badge as a helpful extra. Treat the fee discount and protections as the part you can count.",
      ],
      bullets: [
        "Better visibility in search results (no figure published by eBay).",
        "Extra seller protections on returns.",
        "A path to the Top Rated Plus seal and the 10% fee discount.",
        "A visible badge in your feedback profile.",
      ],
    },
    {
      heading: "7. The three problem numbers explained",
      paragraphs: [
        "Almost every failed attempt comes down to one of three numbers. Learn what each one means and you can control it.",
      ],
      subsections: [
        {
          heading: "Transaction defects",
          paragraphs: [
            "eBay counts two kinds of defect. The first is an unexpected seller cancellation, for example when you cancel because the item is out of stock or already sold. The second is an unresolved buyer issue, which means a case that was closed without the seller resolving it.",
            "Only one defect counts per transaction. You fall to Below Standard only when defects pass 2% of transactions and involve more than 4 different buyers. For Top Rated, the limit is far tighter: 0.5% and no more than 3 buyers.",
            "This is where dropshippers get hurt. If your supplier runs out of stock and you cancel the order, that is a seller cancellation. It is a defect on your record even though the cause was upstream.",
          ],
        },
        {
          heading: "Cases closed without seller resolution",
          paragraphs: [
            "A buyer reports that an item has not arrived, or asks to return it. You do not resolve it. eBay reviews the case and decides you are responsible. That is a case closed without seller resolution. It also counts toward your defect rate.",
            "The allowance is 2 cases or 0.3% of transactions, whichever is higher. The best protection is to answer the buyer first. Read messages and open requests every day, and resolve them before eBay has to step in.",
            "If a case is closed against you and you disagree, you can appeal within 30 days of eBay's decision.",
          ],
        },
        {
          heading: "Late shipments",
          paragraphs: [
            "With tracking from an integrated carrier, a shipment is late if the delivery scan is after the latest estimated delivery date and there is no carrier scan within your handling time. Without tracking, eBay asks the buyer at feedback whether the item arrived on time.",
            "A high late shipment rate alone will not push you to Below Standard. But it will stop you reaching Top Rated, because the limit there is 5 shipments or 3% of transactions on eBay.com.",
            "You can appeal a late shipment with valid tracking that shows the item arrived by the expected date, or a carrier scan within your handling time.",
          ],
        },
      ],
    },
    {
      heading: "8. Why small numbers make the percentages harsh",
      paragraphs: [
        "Percentages are scary when you have few orders. The table shows what each limit means in whole orders at four volumes. We used straight arithmetic on the limits above. These are not eBay figures. They are only what the percentages work out to.",
        "At 100 transactions, 0.5% is half of one order. So a seller with 100 orders effectively cannot have a defect and still meet that percentage. At 1,000 transactions, you can have five. Volume gives you room.",
        "This is also why the counts matter. For cases and late shipments, eBay lets you have a small fixed number of problem orders. So at low volume, the fixed numbers help you. At high volume, the percentages help you.",
      ],
      table: {
        caption: "What each limit equals in orders (our arithmetic, not eBay figures)",
        headers: ["Transactions counted", "Defects at 0.5%", "Late shipments at 3%", "Cases at 0.3%"],
        rows: [
          ["100", "0.5 orders", "3 orders", "0.3 orders"],
          ["200", "1 order", "6 orders", "0.6 orders"],
          ["400", "2 orders", "12 orders", "1.2 orders"],
          ["1,000", "5 orders", "30 orders", "3 orders"],
        ],
      },
    },
    {
      heading: "9. How to check where you stand today",
      paragraphs: [
        "You do not need to guess. eBay shows your level and what it would be if you were evaluated that day.",
        "Open the Seller Dashboard from your Seller Hub, in the Performance tab. It shows your current seller level and the level you would get if eBay evaluated you today. Use the second one. It tells you whether your recent fixes are working before the 20th arrives.",
        "Then open the list of transactions that count against you. Write down each defect, case and late shipment. For each one, ask three things: Was this my fault? Can it be appealed? Will it drop out of the window soon?",
        "Remember that the window is 3 months or 12 months, depending on your volume. A defect from eleven months ago still counts if you are a small seller.",
      ],
      bullets: [
        "Seller Hub, Performance tab: your level and projected level.",
        "Open defects: appeal anything eBay allows (see section 12).",
        "Tracking: check what share of orders have tracking uploaded in time.",
        "Sales: confirm you have 100 transactions and $1,000 in US sales over 12 months.",
      ],
    },
    {
      heading: "10. A step-by-step plan to qualify",
      paragraphs: [
        "Follow these steps in order. They cover the whole path, from a new account to the badge.",
      ],
      subsections: [
        {
          heading: "Step 1: Build the base",
          paragraphs: [
            "Your account must be active for 90 days. Nothing speeds that up. Use the time to sell steadily and learn your process rather than rush for volume.",
            "Aim for 100 transactions and $1,000 in sales with US buyers over 12 months. For many sellers this arrives within a few months of regular selling, but eBay sets no schedule, and we will not promise one.",
          ],
        },
        {
          heading: "Step 2: Never promise what you cannot ship",
          paragraphs: [
            "Set a handling time you can meet every time, even on a bad week. eBay checks that tracking is uploaded within your stated handling time. A realistic handling time is better than a short one you miss.",
            "Do not list items you do not have in stock or cannot fulfil. The Selling practices policy forbids listing items you do not have in inventory unless you have an agreement with a third party to fulfil them.",
          ],
        },
        {
          heading: "Step 3: Upload valid tracking on time",
          paragraphs: [
            "For Top Rated, at least 95% of transactions with US buyers need tracking uploaded within your handling time and validated by the carrier. The Selling practices policy forbids uploading tracking that is invalid or not tied to the transaction.",
            "Make tracking upload part of the same routine as shipping. Do it the same day. Check weekly for orders with no tracking.",
          ],
        },
        {
          heading: "Step 4: Answer buyers fast",
          paragraphs: [
            "Most cases start with a buyer who feels ignored. Reply to messages quickly. When an item is late or wrong, offer a refund or a replacement before the buyer opens a case. A refunded order costs you money, but a closed case against you costs you status.",
          ],
        },
        {
          heading: "Step 5: Cancel as rarely as you can",
          paragraphs: [
            "Cancelling when you are out of stock is an unexpected seller cancellation, which is a defect. Keep stock levels accurate. If you use a supplier, check availability before you list and again when you receive an order.",
            "The Selling practices policy says cancel within 30 days of the sale and use the cancellation tools in My eBay or Seller Hub. It forbids picking a false cancellation reason to dodge a defect.",
          ],
        },
        {
          heading: "Step 6: Check on the 15th, not the 21st",
          paragraphs: [
            "Look at your projected level every week, and again around the 15th of the month. If there is still something to appeal or fix, you have days left before the 20th check.",
          ],
        },
      ],
    },
    {
      heading: "11. Dropshipping and Top Rated: be honest about the limits",
      paragraphs: [
        "Dropshipping can reach Top Rated, but your process must be tighter than a seller who ships from a shelf. You do not control the parcel, yet the numbers are yours.",
        "The main risk is time. If your supplier needs several days to dispatch and then uses a slow route, your orders may be late or may show no scan within your handling time. Top Rated Plus needs same or one-business-day handling. If your supplier cannot dispatch that fast, you cannot honestly offer it.",
        "The second risk is stock. Supplier stock can vanish after a buyer pays. A cancellation is a defect. Pick products and suppliers that keep steady stock, and keep a standby supplier.",
        "The third risk is tracking. Make sure the supplier gives a tracking number that a carrier can validate, and upload it before your handling time ends. The 95% tracking rule is strict.",
        "None of this means dropshipping fails. It means you should test Top Rated against your real supplier times, not your hopes. Use the break-even calculator to check that your price still works with the handling and return terms you can afford.",
      ],
    },
    {
      heading: "12. If you slip: Below Standard, appeals and recovery",
      paragraphs: [
        "Missing Top Rated just keeps you at Above Standard. That is fine. The danger is falling to Below Standard.",
        "Right after an evaluation that puts you Below Standard, eBay may rank your items lower in Best Match, lower your selling limits, block Promoted Listings, hold order funds until tracking shows the item is on its way, and stop you deducting from refunds on used or damaged returns. From the 1st of the following month, higher final value fees may apply. After a long time Below Standard, eBay may move your Store down to Basic or restrict selling.",
        "These limits are lifted on the same timeline if your level improves. So a good month can reverse a bad one.",
      ],
      subsections: [
        {
          heading: "What you can appeal",
          paragraphs: [
            "For a case closed without seller resolution, appeal within 30 days of eBay's decision under the eBay Money Back Guarantee policy.",
            "A transaction defect can be removed in some circumstances. You can ask for removal through Seller Help. If removal puts you back to standard, your level is adjusted at the next evaluation.",
            "For a late shipment, send valid tracking that shows the item arrived by the expected delivery date, or a carrier scan within your handling time.",
            "Defects from buyers who break the Abusive buyer policy are removed automatically, and so are some caused by severe weather or carrier disruption.",
          ],
        },
      ],
    },
    {
      heading: "13. Common mistakes that cost sellers the badge",
      paragraphs: [
        "These mistakes come up again and again. Each one is avoidable.",
      ],
      bullets: [
        "Chasing volume before process. More orders with the same weak process means more defects.",
        "Setting a handling time you cannot keep, then missing it.",
        "Uploading tracking late, or uploading a number that does not match the order.",
        "Ignoring buyer messages until a case opens.",
        "Cancelling for stock reasons and picking a convenient cancellation reason.",
        "Checking your status only after the 20th.",
        "Copying US numbers when you sell on the UK or Australian site.",
        "Assuming the badge brings sales on its own. eBay promises visibility, not a result.",
      ],
    },
    {
      heading: "14. Is Top Rated worth chasing?",
      paragraphs: [
        "For most sellers, yes, but as a side effect of a healthy business, not as a goal on its own. The same habits that earn the badge also protect you from Below Standard, from held funds and from higher fees.",
        "The numbers are modest. A 10% cut on the percentage fee saves $1.36 on a $100 sale. If you also offer free 30-day returns to get Top Rated Plus, you take on return costs. Run your own numbers before you switch every listing to free returns. The return cost calculator shows what returns do to your profit per order.",
        "A sensible path for a new seller is: first stay Above Standard for a few months, then see whether you meet the sales minimums, then decide on Plus listing by listing. Start with products that have low return rates and reliable stock.",
      ],
    },
    {
      heading: "15. Frequently asked questions",
      paragraphs: [
        "How many sales do you need to be an eBay Top Rated Seller? On eBay.com you need at least 100 transactions and $1,000 in sales with US buyers in the last 12 months, plus an account that is active for at least 90 days. On eBay.co.uk the sales figure is £1,000 (€1,500). On eBay.com.au it is AU $1,000.",
        "How often does eBay check Top Rated Seller status? eBay evaluates sellers on the 20th of each month. Sellers who qualify are upgraded on the 1st of the following month. The period looked at is the past 3 months if you had more than 400 transactions in that time, and the past 12 months if you had 400 or fewer.",
        "What is the difference between Top Rated and Top Rated Plus? Top Rated is a status for your account. Top Rated Plus is a seal on listings that offer same or one-business-day handling and free returns of 30 days or longer. On eBay.com, those listings get a 10% discount on final value fees.",
        "Can I lose Top Rated Seller status? Yes. eBay checks every month. If your defects, cases or late shipments rise above the limits, or your tracking rate drops, you can fall back to Above Standard at the next evaluation. If you fall below the minimum, you are Below Standard.",
        "Does being Top Rated lower my eBay fees? Only through Top Rated Plus on eBay.com, and only on listings that qualify. The discount is 10% of the final value fee and does not apply to the per-order fee. The UK and Australian pages we read do not describe this discount.",
        "Can a new seller become Top Rated? You must wait until your account has been active for 90 days and you have the sales minimums. After that, it depends on your performance. Eligible new sellers are upgraded when they pass an evaluation.",
        "Do I need to apply to become Top Rated? No. Once you meet the requirements, eBay upgrades you automatically at your next evaluation. You do not fill in a form.",
        "Does a late delivery caused by the carrier count against me? A late shipment is not counted if tracking shows you shipped on time, and late shipments caused by severe weather or carrier disruption can be removed. If you think one was counted unfairly, appeal with your tracking.",
      ],
    },
  ],
  tools: [
    { label: "eBay fee calculator", href: "/free-tools/ebay-fee-calculator" },
    { label: "eBay return cost calculator", href: "/free-tools/ebay-return-cost-calculator" },
    { label: "eBay break-even calculator", href: "/free-tools/ebay-break-even-calculator" },
  ],
  sources: [
    { label: "eBay Top Rated Seller Program (eBay.com)", url: "https://www.ebay.com/sellercenter/protections/top-rated-program", checkedAt: "2026-12-22" },
    { label: "eBay seller levels and performance standards (eBay.com)", url: "https://www.ebay.com/help/selling/selling-seller-performance/seller-performance-standards?id=4347", checkedAt: "2026-12-22" },
    { label: "eBay seller standards policy (eBay.com)", url: "https://www.ebay.com/help/policies/selling-policies/seller-standards-policy?id=4347", checkedAt: "2026-12-22" },
    { label: "eBay seller performance standards (eBay.co.uk)", url: "https://www.ebay.co.uk/help/selling/selling-seller-performance/seller-performance-standards?id=4347", checkedAt: "2026-12-22" },
    { label: "eBay seller performance standards (eBay.com.au)", url: "https://www.ebay.com.au/help/selling/selling-seller-performance/seller-performance-standards?id=4347", checkedAt: "2026-12-22" },
    { label: "eBay Selling practices policy (eBay.com)", url: "https://www.ebay.com/help/policies/selling-policies/selling-practices-policy?id=4346", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
