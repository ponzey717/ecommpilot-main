import type { GrowthGuide } from "@/content/growth-guides";

// Policy and fee facts: eBay.com and eBay Australia help pages, checked 22 December 2026. We did not verify any third-party vendor prices or features, so none are stated. Examples are plain arithmetic on invented numbers.
export const guide: GrowthGuide = {
  slug: "best-ebay-dropshipping-software",
  title: "eBay Dropshipping Software: How to Choose Safely",
  description: "Choosing eBay dropshipping software? Learn what each tool type does, the policy trap in order automation, the cost maths and a scoring sheet to compare tools.",
  primaryKeyword: "ebay dropshipping software",
  region: "US, UK and Australia",
  status: "published",
  datePublished: "2027-01-01T06:00:00Z",
  dateModified: "2026-12-22",
  topic: "Operations",
  readingMinutes: 16,
  lead: "Most lists of the best eBay dropshipping software are written by the companies that sell it. This guide is different. We have no affiliate links and we do not rank vendors. We show what each kind of software does, which kinds can put your account at risk under eBay's policy, how to work out whether a subscription pays for itself, and how to compare tools with a simple scoring sheet.",
  introSummary: "eBay dropshipping software falls into a few types: product research, listing tools, stock and price monitors, order automation, repricers and profit calculators. Choose by the job you need done, then check eBay's policy, data handling and total cost. Order automation that buys from another retailer after each sale runs into eBay's dropshipping rules, so treat it with care.",
  processFlowTitle: "How to choose eBay dropshipping software",
  processFlow: ["Name the job", "Check eBay policy", "Check data handling", "Work out cost against profit", "Trial with a few listings", "Review monthly"],
  sections: [
    {
      heading: "1. Why this guide does not give you a top ten",
      paragraphs: [
        "Search for eBay dropshipping software and you will find many top ten lists. Most are published by a software company, and most put the publisher first. We do not think that helps you.",
        "We have no affiliate links yet. We do not earn money when you choose any tool. That lets us be direct.",
        "We also tried to read vendor pricing pages on the day we wrote this. Some pages did not open for us. Prices and features change often. Rather than repeat numbers we could not verify, we state none. You will need to check each vendor's own page, on the day you buy.",
        "What we can give you is more useful than a ranking that is out of date next month. We show how to decide what you need. We show how to test it against eBay's own policy. And we show how to work out whether it pays for itself.",
        "We also keep the language simple. Software pages love jargon. We will not.",
      ],
    },
    {
      heading: "2. Start with the job, not the tool",
      paragraphs: [
        "Software does a job. If you do not know the job, you will buy features you never use.",
        "Write down where your time and money actually go. Is it finding products? Writing listings? Checking supplier stock? Working out prices? Sending orders to a supplier? Each answer points to a different kind of tool.",
        "Most beginners need less software than they think. Before you pay for anything, ask whether a free tool and a spreadsheet could do the job for a month. If they can, start there. You will learn what you really need, and you will buy with open eyes.",
      ],
    },
    {
      heading: "3. The six types of eBay dropshipping software",
      paragraphs: [
        "Almost every product on the market is one of these types, or a bundle of several. Knowing the type tells you the risk.",
      ],
      table: {
        caption: "Types of eBay dropshipping software, what they do and what to watch",
        headers: ["Type", "What it does", "Main thing to watch"],
        rows: [
          ["Product research", "Shows sold items, prices and trends", "Is the data from the market where you sell? Does it show real sold results?"],
          ["Listing tools", "Creates or bulk edits listings", "Does it copy someone else's photos and text?"],
          ["Stock and price monitors", "Checks supplier stock and price", "How often does it check? Does it pause listings?"],
          ["Order automation", "Passes eBay orders to a supplier", "Does it buy from a retail site after each sale? Who gets buyer data?"],
          ["Repricers", "Changes your price by rules", "Can it push a price below break-even?"],
          ["Profit calculators", "Works out profit after costs", "Are the fee rates current and for your site?"],
        ],
      },
    },
    {
      heading: "4. Product research tools",
      paragraphs: [
        "Research tools help you pick what to sell. They show which items sold, at what price, and how many sellers compete.",
        "eBay has its own. eBay's help page says Product Research in Seller Hub gives access to the last three years of eBay sales data, and lets you filter searches from one day up to three years. It says sellers with access to Seller Hub can use it. The page does not state a price, so check your own account.",
        "That makes eBay's tool the natural first step. It uses eBay's own data for the eBay site you pick, and it costs you no extra tool or login.",
        "Paid research tools may add things such as faster filters, saved searches, supplier matching or competitor tracking. If you consider one, ask three questions. Where does the data come from? Does it show sold results or only active listings? Can you set the marketplace, such as US, UK or Australia?",
        "Remember the evidence rule. Active listings show what sellers hope for. Sold results show what buyers paid. A tool that mixes them can mislead you.",
      ],
    },
    {
      heading: "5. Listing tools",
      paragraphs: [
        "Listing tools save time when you have many products. They can create listings from templates, edit prices in bulk and fix titles.",
        "The risk is copying. Some tools import titles, text and photos from a supplier or a competitor with one click. Photos and text belong to someone. Using them without the right to do so can cause problems with eBay and with the owner.",
        "A good use of a listing tool is bulk edits to your own listings. Changing a shipping policy across fifty items is a fine job for software.",
        "A poor use is mass-listing products you have never seen. Check every listing yourself before it goes live. An accurate listing that sells is worth more than a hundred copies that do not.",
      ],
    },
    {
      heading: "6. Stock and price monitors",
      paragraphs: [
        "A monitor watches your supplier and tells you when stock or price changes. For a dropshipper this is valuable, because out-of-stock sales become cancellations.",
        "Ask how often the tool checks. A check once a day is very different from a check every hour. Ask what happens when stock runs out. Does the tool end the listing, set the quantity to zero or only send you an email?",
        "Ask what happens when the supplier price rises. A good tool warns you and shows your new profit. A poor tool silently keeps selling at a loss.",
        "Remember that a monitor reports what the supplier page shows. Supplier pages are not always right. Test with real orders and sample purchases.",
      ],
    },
    {
      heading: "7. Order automation: the policy question",
      paragraphs: [
        "This is the most advertised feature, and the one that deserves the most care.",
        "Order automation takes an eBay order and sends it to a supplier, often with one click or none. It saves time. If you handle many orders, the time saving is real.",
        "The question is what the tool does behind the scenes. If it places an order on a retail site or marketplace after your sale and ships to your buyer, that matches the practice eBay's dropshipping page says is not allowed. The page says you must not list an item, then buy it from another retailer or marketplace that ships it directly to your customer.",
        "If the tool instead passes the order to a wholesaler you have a contract with, or to a partner that holds stock you already own, the situation differs. eBay Australia's page says dropshipping is permitted provided you have pre-purchased the stock.",
        "So ask the vendor plainly: which suppliers does your tool order from, and does it follow eBay's current dropshipping and third-party fulfilment policy? Do not accept a vague answer. And remember that a vendor's claim does not protect your account. You are the seller, and you answer to eBay.",
      ],
      subsections: [
        {
          heading: "Buyer data and who sees it",
          paragraphs: [
            "Order automation sends your buyer's name and address to another company. eBay Australia's third-party fulfilment policy says your provider must be contractually barred from using or sharing eBay order information, including buyer names and contact details, for anything other than fulfilling that specific order.",
            "That condition applies to the supplier. But think about the software company too. It also sees the data. Read its privacy terms. Ask what it stores, for how long and whether it uses data for anything else.",
          ],
        },
      ],
    },
    {
      heading: "8. Repricers and automatic price changes",
      paragraphs: [
        "A repricer changes your price when competitors move. Some sellers love them. They can also hurt you.",
        "Here is the danger in numbers. Use a made-up item with a landed cost of $14.00 on eBay.com, with fees of 13.6% plus $0.40. At $29.99 your profit is $11.51. If a rule lowers the price to $27.99, profit falls to $9.78. At $24.99 it is $7.19. At $19.99 it is only $2.87.",
        "That is a drop from $11.51 to $2.87 caused by a rule. A competitor's panic sale can pull your profit to nothing.",
        "If you use a repricer, always set a floor. The floor should be at least your break-even price plus the profit you need. Check that the tool really enforces it. Test it on one listing first.",
        "Also check how it handles your costs. Does it know your supplier price changed? A repricer that ignores your landed cost may price you below it.",
      ],
      table: {
        caption: "What a price drop does (made-up item, landed cost $14.00, eBay.com 13.6% + $0.40, free shipping to the buyer)",
        headers: ["Price", "eBay fees", "Net profit"],
        rows: [
          ["$29.99", "$4.48", "$11.51"],
          ["$27.99", "$4.21", "$9.78"],
          ["$24.99", "$3.80", "$7.19"],
          ["$19.99", "$3.12", "$2.87"],
        ],
      },
    },
    {
      heading: "9. Profit calculators",
      paragraphs: [
        "A calculator tells you whether a sale makes money. It is the simplest tool and often the most valuable.",
        "A good one lets you enter supplier price, supplier shipping, tax, selling price, ad rate and return rate, and uses current fee rules for your eBay site. Check the date of its fee data, and compare its fee result with your own eBay statement.",
        "Our free eBay dropshipping profit calculator, break-even calculator and return cost calculator are on this site. We do not ask you to subscribe. We tell you exactly which fee rules they use and the limits of what they can know.",
        "Use a calculator before you pay for any other software. If a product does not pass the profit test, no tool will fix it.",
      ],
    },
    {
      heading: "10. Does a subscription pay for itself?",
      paragraphs: [
        "A subscription is a cost on every order. You need a clear answer to this: how many extra profitable orders must the tool bring or save to cover its price?",
        "Take our made-up item that makes $11.51 per order on eBay.com. Suppose a tool costs $30 per month. You need 3 orders worth of profit to cover it, because 30 divided by 11.51 is 2.6, and you cannot sell part of an order. If a tool costs $100 per month, you need 9 orders.",
        "Those numbers are examples. We are not quoting any vendor's price. Replace them with the real price on the vendor's page.",
        "Next, ask how the tool earns that money. A tool can add profit in two ways. It can help you sell more, or it can save you time or avoid losses. Be honest about which one it does for you.",
        "Time savings count only if you use the saved time well. If order automation saves you ten minutes per order and you handle 100 orders, that is about 17 hours. That is real. But it only helps if the orders are allowed and profitable.",
        "Be careful with free trials. Many tools are cheap to start and costly to leave. Check how to cancel, whether data can be exported and whether the price rises after the trial.",
      ],
      table: {
        caption: "Orders needed to cover a subscription (profit per order $11.51 from the made-up example)",
        headers: ["Monthly tool cost (example)", "Orders needed to cover it"],
        rows: [
          ["$30", "3"],
          ["$100", "9"],
        ],
      },
    },
    {
      heading: "11. A scoring sheet to compare tools fairly",
      paragraphs: [
        "Use one sheet for every tool you consider. Score each line from 0 to 2. Zero means no or unknown. One means partly. Two means yes, and you checked it yourself.",
        "Add the score only to compare tools against each other. Do not treat it as a rating of quality. The point is to make you check the same things for every vendor.",
      ],
      bullets: [
        "Does it do the one job I named in section two?",
        "Does the vendor say which suppliers its order tool uses?",
        "Does its approach fit eBay's current dropshipping policy for my site?",
        "Does it support my eBay site and currency?",
        "Does it show sold data, not only active listings?",
        "Can I set a price floor, and does it enforce it?",
        "Does it show my profit after fees, or only the price?",
        "Are the fee rates dated and correct for my site?",
        "Is the privacy policy clear about buyer data?",
        "Can I cancel easily and export my data?",
        "Is the price shown on the vendor's own page, with what it includes?",
        "Is there a free trial or refund period I have read the terms of?",
      ],
    },
    {
      heading: "12. Red flags in vendor marketing",
      paragraphs: [
        "Software pages are advertisements. Read them as such. Watch for these signals.",
      ],
      bullets: [
        "Income promises, screenshots of big sales and phrases like passive income.",
        "No mention of eBay's dropshipping policy at all.",
        "A claim that the tool keeps you safe from eBay. No tool can promise that.",
        "Prices that hide what is included, or that need an email before you can see them.",
        "Reviews that look the same or appear only on the vendor's own site.",
        "A comparison table in which the publisher wins every row.",
        "Pressure to buy today.",
      ],
    },
    {
      heading: "13. Free and low-cost alternatives to start with",
      paragraphs: [
        "You can do a lot without paying. Here is a starter kit.",
        "For research, use eBay's Product Research in Seller Hub. For prices, use a calculator and a spreadsheet. For stock, check your top suppliers by hand on a schedule. For listings, write your own and use bulk edit tools inside eBay for simple changes.",
        "This kit costs little and teaches you what matters. After a month or two, you will know where software would help. Then you can look for a tool that fixes that one problem.",
        "Our free tools include the fee calculator, the break-even calculator, the dropshipping profit calculator and the return cost calculator. They are free to use and need no account.",
      ],
    },
    {
      heading: "14. A simple trial plan for any tool",
      paragraphs: [
        "Never move your whole shop to a new tool on day one. Use a trial plan.",
        "First, pick three listings. Choose products you already know. Second, write down your current profit, time spent and problems for those listings. Third, switch only those three listings to the tool for two or three weeks.",
        "Fourth, compare. Did profit rise? Did time fall? Did errors appear? Did the tool follow your price floor? Did any order go wrong?",
        "Fifth, decide. If the tool does not clearly help, cancel before the next bill. If it does, expand slowly and keep checking your eBay statements against what the tool shows.",
        "Keep records of the decision and the date. When a vendor changes price or features, you can review again.",
        "Write down what failure would look like before you start. For example: profit per order falls, a listing sells below its floor, a stock check misses an out-of-stock item, or a support request goes unanswered for days. If any of those happens, stop the trial and ask why.",
        "Also test support. Send one real question during the trial and see how long the answer takes. When something breaks on a busy day, support speed matters more than a feature list.",
        "Last, remember that a tool is not a strategy. It makes a good process faster and a bad process worse. Fix the process first: honest listings, a real supplier arrangement, sold evidence and a profit sum for every product.",
      ],
    },
    {
      heading: "15. What to do about eBay accounts and passwords",
      paragraphs: [
        "A tool needs access to your eBay account. Be careful how you give it.",
        "Use the sign-in or authorization flow that eBay itself provides for connected apps. Do not share your eBay password in an email or chat. If a vendor asks for your password in a form that is not eBay's, stop.",
        "Review which apps you have authorized from time to time. Remove tools you no longer use.",
        "Keep your own copies of important data: listings, orders and supplier records. If a tool closes or your access ends, you still hold what you need.",
      ],
    },
    {
      heading: "16. What you need at each stage",
      paragraphs: [
        "Your needs change as you grow. Buying the large package on day one is the usual mistake.",
      ],
      subsections: [
        {
          heading: "Stage one: under ten listings",
          paragraphs: [
            "You need research, a calculator and a spreadsheet. Everything else can wait. You can check stock by hand. You can write listings yourself. The most important job is learning which products make money.",
          ],
        },
        {
          heading: "Stage two: dozens of listings",
          paragraphs: [
            "Manual stock checks start to eat time. A stock and price monitor may now be worth it. Bulk edits help when you change shipping or returns settings. Keep a profit calculator close and keep checking fees against your statement.",
          ],
        },
        {
          heading: "Stage three: many orders per day",
          paragraphs: [
            "Order handling becomes a real chore. This is where order tools tempt sellers. Check the policy question in section seven first. Ask whether holding stock or using a wholesaler who integrates with your systems would be safer.",
            "At this stage, also think about backup. If a tool fails, can you still ship orders? Keep a manual process on paper.",
          ],
        },
      ],
    },
    {
      heading: "17. Questions to send a vendor before you pay",
      paragraphs: [
        "Send these in writing and keep the answers. A good vendor replies clearly. A poor one dodges.",
      ],
      bullets: [
        "Which suppliers or marketplaces does your order tool place orders with?",
        "How does your approach fit eBay's current dropshipping and third-party fulfilment policy?",
        "Which eBay sites and currencies do you support?",
        "Where does your sold data come from, and how often does it update?",
        "How often do you check supplier stock and price?",
        "Can I set a minimum price that your repricer will never go below?",
        "What buyer data do you store, for how long, and who can see it?",
        "What is the total monthly cost, including every add-on?",
        "How do I cancel, and can I export my data?",
        "What happens to my listings if I stop paying?",
      ],
    },
    {
      heading: "18. Frequently asked questions",
      paragraphs: [
        "What is the best eBay dropshipping software? There is no single best tool, because the right choice depends on the job you need done and on the supply route you use. Start with eBay's own research tool and a free calculator, then add paid software only to solve a specific problem.",
        "Is eBay dropshipping software allowed by eBay? Software itself is not the issue. What the software does is. eBay's dropshipping page says buying an item from another retailer or marketplace after a sale, and shipping it to your customer, is not allowed. A tool that automates that practice does not make it allowed.",
        "Do I need software to start eBay dropshipping? No. You can research with eBay's Product Research, calculate profit with a free calculator and check supplier stock by hand while you learn.",
        "How much does eBay dropshipping software cost? Prices vary by vendor and change often, and we did not verify any vendor price for this guide. Check the vendor's own page, then use the subscription maths in section ten.",
        "Can software guarantee profit? No. Software can only use the numbers you give it. A tool cannot fix a product with no margin or a supplier that ships late.",
        "What is a repricer and is it safe? A repricer changes your price by rules. It is safe only if you set a floor that covers your costs and profit, and you check that the tool respects it.",
        "Does dropshipping software store my buyers' data? Order tools usually pass buyer names and addresses to suppliers. Read the vendor's privacy terms, and remember eBay Australia's policy says providers must be contractually barred from using that data for anything but fulfilling the order.",
        "How do I compare two tools fairly? Use the same scoring sheet for both, check each claim on the vendor's own page and trial each on a few listings for a few weeks.",
      ],
    },
  ],
  tools: [
    { label: "eBay dropshipping profit calculator", href: "/free-tools/ebay-dropshipping-profit-calculator" },
    { label: "Break-even calculator", href: "/free-tools/ebay-break-even-calculator" },
    { label: "Return cost calculator", href: "/free-tools/ebay-return-cost-calculator" },
    { label: "eBay fee calculator", href: "/free-tools/ebay-fee-calculator" },
  ],
  sources: [
    { label: "eBay dropshipping policy (eBay.com)", url: "https://www.ebay.com/help/selling/posting-items/setting-postage-options/drop-shipping?id=4176", checkedAt: "2026-12-22" },
    { label: "eBay Australia dropshipping policy", url: "https://www.ebay.com.au/help/policies/selling-policies/drop-shipping-policy?id=4176", checkedAt: "2026-12-22" },
    { label: "eBay Australia third-party fulfilment policy", url: "https://www.ebay.com.au/help/policies/selling-policies/selling-practices-policy/thirdparty-fulfilment-policy?id=4718", checkedAt: "2026-12-22" },
    { label: "eBay Product Research", url: "https://www.ebay.com/help/selling/selling-tools/product-research?id=4853", checkedAt: "2026-12-22" },
    { label: "eBay.com selling fees", url: "https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4822", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
