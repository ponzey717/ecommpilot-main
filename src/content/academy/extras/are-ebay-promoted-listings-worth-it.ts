import type { GrowthGuide } from "@/content/growth-guides";

type Section = GrowthGuide["sections"][number];

// Extra long-form sections. Examples are plain arithmetic on eBay.com 13.6% + $0.40 per order ($0.30 up to $10).
export const promoExtra: Section[] = [
  {
    heading: "General and Priority: the two ways to pay for ads",
    paragraphs: [
      "eBay sells its ad product in more than one way. On its seller pages eBay calls the two main choices the General strategy and the Priority strategy. Many guides still use the older names, Standard and Advanced. The difference that matters to your profit is how you pay.",
      "With the General strategy you pay a percentage of the sale, and only when the promoted item sells after a click on your ad. eBay's help page says the rate you set can run from 2% to 100% of the total sale amount, and that a higher rate can mean more ad placements. You are charged once per sale, even if the buyer clicked your ad several times.",
      "With the Priority strategy you pay per click. eBay's help page says you pay for valid clicks on your ads whether or not the item sells. The price of a click comes from an auction, and eBay names listing quality, keyword relevance, your bid, competition from other sellers and a reserve price as the factors. Priority campaigns also add keyword targeting. A sale can count as a direct sale (the exact item the buyer clicked) or a halo sale (the same buyer buys another item from your store after clicking a Priority ad).",
      "For a new seller, the General strategy is the safer start. The cost is tied to a sale, so you cannot pay for clicks that go nowhere. The Priority strategy can make sense later, once you know your conversion rate and your margin. eBay's pages do not list eligibility rules for Priority in the places we checked, so open Seller Hub to see whether it is available to you.",
    ],
    table: {
      caption: "General versus Priority, from eBay's own help pages",
      headers: ["Point", "General strategy", "Priority strategy"],
      rows: [
        ["How you pay", "A percentage of the total sale amount, only when the item sells after a click", "A price per valid click, whether or not the item sells"],
        ["How the price is set", "You choose the ad rate (2% to 100%)", "An auction, with a reserve price"],
        ["Risk if the listing does not convert", "You pay nothing", "You still pay for the clicks"],
        ["Extra controls", "Dynamic or fixed rate", "Keyword targeting and other advanced controls"],
        ["Good first step for", "Most new advertisers", "Sellers who already track conversion and margin"],
      ],
    },
  },
  {
    heading: "How the 30-day window decides what you pay for",
    paragraphs: [
      "Under the General strategy, eBay counts a sale as promoted when a buyer clicks your ad and then buys the item within 30 days of that click. That is the attribution window on eBay's help page. It has three effects that surprise new sellers.",
      "First, a buyer can click your ad, leave, come back through a free search result two weeks later and buy. You still pay the ad fee, because the click came first and the sale was inside the window. Second, you are charged once per sale, not once per click. Third, if a buyer purchases several units in separate transactions, eBay applies the fee from the buyer's last click within the window to each transaction.",
      "Best Offer adds one more rule. eBay says that if a buyer clicked your General ad within 30 days and you then accept their Best Offer, you pay an ad fee on the final total at the rate in force at the time of sale. The item must be promoted both at the time of the click and at the time of the sale. So an accepted offer is not exempt. Include the ad rate when you decide the lowest offer you can accept.",
      "The fee also uses the ad rate in effect on the day of the sale, not the day of the click. If you raise your rate this week, a sale that comes from last week's click is charged at the new rate. Change rates on purpose, and write the date down.",
    ],
  },
  {
    heading: "Dynamic or fixed ad rate: which to pick",
    paragraphs: [
      "eBay offers two ways to manage the rate on a General campaign. A dynamic rate updates daily to follow eBay's suggested rate. A fixed rate stays where you put it until you change it.",
      "The suggested rate is eBay's estimate of the rate that helps a listing get seen in its category. It does not know your costs. A listing with a thin margin can be given a suggested rate that is higher than the whole profit. That is why a dynamic rate is risky for low-margin products. It can rise without asking you.",
      "A simple rule works well. Use a fixed rate on any listing where you have worked out the break-even rate. Use a dynamic rate only on listings with a wide margin, where even a high suggested rate leaves real profit, and check it every week. Never leave a dynamic campaign unattended on a product where the break-even rate is under about 10%.",
    ],
  },
  {
    heading: "What an ad rate costs at different sale totals",
    paragraphs: [
      "The ad fee is a percentage of the total sale amount. On eBay's fee pages that total includes item price, shipping and tax in some cases, so the ad fee grows with the order. The table shows the ad fee alone on four sale totals. It does not include your normal eBay fees.",
      "Two things stand out. A 5% ad on a $20 order costs only $1.00, but a 10% ad on a $150 order costs $15.00. High-priced items carry large ad fees even at modest rates. And the same rate takes a very different share of profit, because margins are not the same on a $20 order and a $150 order.",
    ],
    table: {
      caption: "Ad fee in dollars (rate times total sale amount)",
      headers: ["Sale total", "3% ad", "5% ad", "8% ad", "10% ad"],
      rows: [
        ["$20", "$0.60", "$1.00", "$1.60", "$2.00"],
        ["$40", "$1.20", "$2.00", "$3.20", "$4.00"],
        ["$80", "$2.40", "$4.00", "$6.40", "$8.00"],
        ["$150", "$4.50", "$7.50", "$12.00", "$15.00"],
      ],
    },
  },
  {
    heading: "The share of promoted sales an ad must cause",
    paragraphs: [
      "Section 5 of this guide explains that some promoted sales would have happened anyway. Here is a way to put a number on it. Call the profit on a sale before ads P, and the ad fee on that sale A. Suppose the ad causes a share f of your promoted sales, and the rest would have happened without it. The ad pays for itself when f is bigger than A divided by P.",
      "The reason is simple. On every promoted sale you pay A. On the share f that the ad caused, you also earn P that you would not otherwise have. So you gain f times P on average and pay A. You break even when f times P equals A.",
      "Use the two products from earlier. Both sell at $40 with $5.84 of eBay fees. Product X earns $12.16 before ads. At a 5% ad rate the fee is $2.00, so the ad must cause at least 16.4% of promoted sales ($2.00 divided by $12.16). At a 10% rate the fee is $4.00, so it must cause 32.9%. Product Y earns only $3.16 before ads. At 5% the ad must cause 63.3% of its promoted sales. At 10% the fee of $4.00 is bigger than the $3.16 of profit, so the number is above 100%. No amount of extra sales can rescue that rate.",
      "To see how this works with real volumes, imagine 100 promoted sales of Product X at a 5% rate. This is an illustration with assumed shares, not a measurement. Profit after ads is 100 times $10.16, which is $1,016.00. If the ad caused 70% of those sales, you would have made only 30 sales without it, worth $364.80, so the ad added $651.20. If it caused 30%, you would have made 70 sales anyway, worth $851.20, so the ad added $164.80. If it caused only 10%, you would have made 90 sales anyway, worth $1,094.40, and the ad lost you $78.40.",
      "You will never know f exactly. But the table below shows why the first question about any ad is not the ad rate. It is how much profit the sale carries. Wide margins can tolerate a weak ad. Thin margins cannot.",
    ],
    table: {
      caption: "Share of promoted sales an ad must cause to break even ($40 sale, eBay.com)",
      headers: ["Product", "Profit before ads", "At 5% ad ($2.00)", "At 10% ad ($4.00)"],
      rows: [
        ["X (landed $22)", "$12.16", "16.4%", "32.9%"],
        ["Y (landed $31)", "$3.16", "63.3%", "Above 100%: cannot pay"],
      ],
    },
  },
  {
    heading: "Reading the Advertising dashboard without fooling yourself",
    paragraphs: [
      "eBay shows ad results in the Advertising dashboard in Seller Hub. Its help page lists impressions, clicks, quantity sold, sales, ad fees, conversion rate, return on ad spend (ROAS) and cost per click. It also warns that the figures can take up to 72 hours to reconcile, so do not judge a campaign on the first day. You can also build a report in the Reports tab and schedule it daily, weekly or monthly.",
      "Most sellers look at ROAS first, because it is one number. ROAS is usually defined as sales from the ad divided by the ad fees. If a campaign brought $800 of sales and cost $40 in ad fees, ROAS is 20. That looks wonderful. But it says nothing about your costs. If the product cost you 80% of the sale price, those $800 of sales may have left almost no profit before the ad was even paid for.",
      "So translate every dashboard result into profit. Take the sales figure, multiply by your margin before ads, then subtract the ad fees. For Product X in the example above, 20 promoted sales at $40 and a 5% rate is $800 of sales and $40.00 of ad fees. Profit is 20 times $10.16, which is $203.20. For Product Y the same activity gives 20 times $1.16, which is $23.20. The ROAS figure is identical for both. The profit is not.",
      "Also note that eBay's metric definitions say sales figures include returned or cancelled transactions. The page does not state whether the ad fee is refunded when an order is returned. Read the current terms in your own account, and keep returns in mind when you judge a campaign.",
    ],
    bullets: [
      "Clicks and impressions show attention, not profit.",
      "Conversion rate shows how many clicks turn into sales. A low rate often points to the listing, not the ad.",
      "ROAS ignores your product cost. Always turn it into profit.",
      "Give each test at least a few weeks, and wait out the 72-hour reconcile delay before you decide.",
    ],
  },
  {
    heading: "Off-eBay placements",
    paragraphs: [
      "eBay says that by default, listings in a General campaign can also appear in sponsored placements outside eBay. Sellers can ask to opt out, and eBay states the change takes effect about seven days after the request. This matters because it changes where your ad money goes.",
      "If your dashboard shows clicks that do not turn into sales, ask whether you want your ads shown off eBay at all. We cannot say which choice is better for you. We can say that eBay's page makes it a choice, and that you should make it on purpose and record the date, so you can compare results before and after.",
    ],
  },
  {
    heading: "A short decision path for a new listing",
    paragraphs: [
      "Use these steps in order. They take about ten minutes per product and help you avoid the most common ad mistakes.",
    ],
    bullets: [
      "Work out your profit before ads with the fee calculator or the profit calculator.",
      "Divide that profit by the total sale amount to get the break-even ad rate.",
      "If the break-even rate is under about 5%, fix the margin before you buy ads.",
      "Check that the listing already has good photos, a clear title and a price in line with sold prices.",
      "Choose the General strategy and a fixed rate at about a third to a half of break-even.",
      "Compare that rate with eBay's suggested rate. If yours is much lower, expect fewer placements.",
      "Run it for several weeks. Record sales, ad fees and profit, not only ROAS.",
      "Raise the rate only if the ad still earns a profit after the change. Lower or stop it if the product sells as well without help.",
    ],
  },
  {
    "heading": "Two products, two answers",
    "paragraphs": [
      "The same ad rate can be sensible for one product and foolish for another. Compare two products that both sell at $40 on eBay.com.",
      "Product X cost $22 landed, so fees are $5.84 and profit is $12.16 before ads. Its break-even ad rate is 30.4%. A 5% ad costs $2.00 and leaves $10.16.",
      "Product Y cost $31 landed, so fees are $5.84 and profit is $3.16 before ads. Its break-even ad rate is only 7.9%. A 5% ad costs $2.00 and leaves $1.16, which is a margin of 2.9%.",
      "For Y, a normal ad rate takes most of the profit. Ads on Y make sense only if they bring many extra sales, which is a large bet on thin margin. X can carry an ad without much strain."
    ],
    "table": {
      "caption": "Same price, different margins ($40 sale, eBay.com)",
      "headers": [
        "Product",
        "Profit before ads",
        "Break-even ad rate",
        "Profit at 5% ad",
        "Margin at 5% ad"
      ],
      "rows": [
        [
          "X (landed $22)",
          "$12.16",
          "30.4%",
          "$10.16",
          "25.4%"
        ],
        [
          "Y (landed $31)",
          "$3.16",
          "7.9%",
          "$1.16",
          "2.9%"
        ]
      ]
    }
  },
  {
    "heading": "A four-week test plan",
    "paragraphs": [
      "You do not need special software to test ads. You need a plan and a notebook."
    ],
    "bullets": [
      "Week 0: record sales for each listing for the past four weeks as a baseline.",
      "Pick listings of similar price and demand. Promote half. Leave half unpromoted.",
      "Weeks 1 to 4: keep prices and photos the same. Change nothing else.",
      "At the end, compare sales, profit and ad fees for both groups.",
      "Keep ads only where extra profit after ad fees is clearly positive."
    ]
  },
  {
    "heading": "What to do when ads do not work",
    "paragraphs": [
      "If you see no extra sales, stop the ad on that listing and look at the basics. Is the title clear? Are the photos sharp? Is the price in line with sold items? Is delivery competitive? Fixing these costs nothing and often works better than paying for position.",
      "If you do see extra sales but profit falls, your ad rate is too high for the margin. Lower it in small steps until profit per sale and sales volume are both acceptable."
    ]
  }
];
