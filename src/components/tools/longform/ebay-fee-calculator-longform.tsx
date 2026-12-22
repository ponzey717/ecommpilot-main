import Link from "next/link";
import { ComparisonTable, Faq } from "@/components/learn/content-blocks";
import { AdSlot } from "@/components/ads/ad-slot";

// Long-form guidance under the eBay fee calculator.
// Every fee figure below comes from eBay's own fee pages, checked 22 December 2026. Examples leave out
// shipping and sales tax so the arithmetic stays clear. Rates change: the sources list links the official pages.
const checked = "22 December 2026";

const faq = [
  { question: "How much does eBay take from each sale?", answer: "On eBay.com, most categories pay a final value fee of 13.6% of the total sale amount up to $7,500, then 2.35% on the part above $7,500. On top of that comes a per-order fee of $0.30 for orders of $10.00 or less and $0.40 for orders over $10.00. Some categories have different rates, so pick your category in the calculator." },
  { question: "Is the eBay fee calculated on the item price only?", answer: "eBay says the final value fee is a percentage of the total sale amount. In practice that is more than the item price, because shipping you charge the buyer is part of what the buyer pays. Check the official fee page for how your market treats shipping and tax, and use the calculator’s shipping field so the estimate is not too low." },
  { question: "Do I pay eBay a fee if my item does not sell?", answer: "The final value fee and per-order fee are charged only when an item sells. Listing (insertion) fees are separate. On eBay.com, sellers without a Store get 250 free listings a month and then pay $0.35 per extra listing, so a seller who stays under the free allowance pays no insertion fees." },
  { question: "What is the per-order fee?", answer: "It is a fixed amount added to each order. On eBay.com it is $0.30 for orders of $10.00 or less and $0.40 for orders over $10.00. On eBay UK it is £0.30 for orders of £10.00 or less and £0.40 above that. It is charged per order, not per item, so a buyer who buys three items in one order pays you one per-order fee." },
  { question: "What is the international fee?", answer: "On eBay.com it is 1.65% of the total sale amount. It applies when the delivery or buyer address is outside the US and you are not using eBay International Shipping. It does not apply if your registered address is in the US and you use eBay International Shipping. Other marketplaces have their own international rates." },
  { question: "What happens if my seller level drops to Below Standard?", answer: "eBay adds a surcharge to your final value fee. On eBay.com it is an extra 6% of the sale, rising to 7% after four or more consecutive months Below Standard. On a $50 sale that is $3.00 more. This is why a profit estimate for a seller with poor metrics must use a higher fee rate." },
  { question: "Do fees differ between private and business sellers?", answer: "On eBay UK, fees differ for private sellers, and eBay points to a separate private-seller fee article. In Australia, eBay says selling is free for Australia-based sellers who are not Pro sellers, within the limits on its fee page. On eBay.com the standard fee schedule applies to the account. Always read your own market’s fee page." },
  { question: "Why is my real fee different from the calculator?", answer: "The most common reasons are the category rate, shipping charged to the buyer, sales tax, promoted listing ad fees, a seller-level surcharge, a Store subscription, and promotions or credits on your account. Compare one real order in your Seller Hub with the calculator and adjust the inputs until they match." },
  { question: "How do I work out the lowest price I can sell for without losing money?", answer: "Add your item cost, shipping cost and the fixed per-order fee. Then divide by one minus your fee rate. On eBay.com with a 13.6% rate and a $20.00 item cost, that is ($20.00 + $0.40) ÷ 0.864, which is about $23.61. Our break-even calculator does this for you." },
  { question: "Are eBay fees tax deductible?", answer: "In many places, selling fees count as a business expense, but tax rules depend on your country and situation. Ask an accountant. Keep your monthly eBay fee reports, because they list every fee charged." },
  { question: "Does the calculator include promoted listing fees?", answer: "Promoted Listings ad fees depend on the ad rate you choose, so they are not part of the base fee. Use our Promoted Listings calculator to see how an ad rate changes your profit." },
  { question: "Can I use this calculator for eBay UK and eBay Australia?", answer: "Yes. Choose the marketplace at the top of the calculator. Each marketplace has its own fee schedule, currency and tax treatment, so do not apply US rates to a UK or Australian sale." },
];

export function EbayFeeCalculatorLongform() {
  return (
    <article className="tool-longform ac-prose" id="fee-guide">
      <p className="tool-longform-intro"><strong>Short answer:</strong> on eBay.com, a typical sale in most categories costs 13.6% of the total sale amount plus a $0.30 or $0.40 per-order fee. Your real cost depends on your category, your seller level and what the buyer pays for shipping. The calculator above does the sum. This guide explains every part of it, so you can check the result and set a price that leaves you real profit.</p>

      <section className="ac-section" id="what-it-does">
        <h2>What an eBay fee calculator does</h2>
        <p>An eBay fee calculator answers one question: after eBay takes its fees, what is left of the money the buyer paid? That left-over amount is your payout. Take away what the item cost you and what you paid to post it, and you have your profit.</p>
        <p>Sellers use a fee calculator at three moments. The first is before buying stock, to see if a product can make money at all. The second is when pricing a listing, to find the lowest price that still leaves a margin. The third is after a sale, to check that the fees on the order match what they expected. A good calculator also shows the numbers in a way you can verify, which is why this page lists the rates, the formulas and the sources.</p>
        <p>This page is written for sellers on eBay.com (US), eBay UK and eBay Australia. The calculator itself supports more marketplaces. Fee schedules differ by market, so always pick the marketplace that matches the site where you list.</p>
      </section>

      <section className="ac-section" id="how-fees-work">
        <h2>How eBay selling fees work, in plain words</h2>
        <p>eBay charges in layers. Each layer has its own name and its own rule. Once you know the layers, every fee statement becomes easy to read.</p>
        <ul className="ac-checks">
          <li><strong>Insertion fee.</strong> A fee to list an item. Most sellers get a free monthly allowance and pay only for listings above it.</li>
          <li><strong>Final value fee.</strong> A percentage of the total sale amount, charged only when the item sells. This is the biggest fee for most sellers.</li>
          <li><strong>Per-order fee.</strong> A small fixed amount on every order.</li>
          <li><strong>International fee.</strong> An extra percentage when the sale crosses a border and you are not using eBay International Shipping.</li>
          <li><strong>Surcharges.</strong> Extra percentage points when your seller level is Below Standard, or when buyers report too many items not as described.</li>
          <li><strong>Optional fees.</strong> Promoted Listings ad fees, listing upgrades and Store subscriptions. You choose these.</li>
        </ul>
        <p>Only the final value fee and the per-order fee apply to almost every sale. The others apply in special cases. That is why the first number you should know is your category’s final value fee rate.</p>
      </section>

      <section className="ac-section" id="us-fees">
        <h2>eBay.com (US) fees, checked {checked}</h2>
        <p>These are the figures eBay publishes for sellers without a Store on its US selling fees page. Fees for individual categories can differ, and Store subscribers have a separate page, so treat this table as the base case.</p>
        <ComparisonTable
          caption={`eBay.com selling fees for sellers without a Store, checked ${checked}`}
          headers={["Fee", "Rate or amount", "When it applies"]}
          rows={[
            ["Final value fee (most categories)", "13.6% up to $7,500, then 2.35% above $7,500", "Every sale, on the total sale amount"],
            ["Per-order fee", "$0.30 if the order is $10.00 or less; $0.40 if over $10.00", "Every order"],
            ["Insertion fee", "First 250 listings a month free, then $0.35 per listing", "When you list above the free allowance"],
            ["International fee", "1.65% of the total sale amount", "Delivery or buyer address outside the US, without eBay International Shipping"],
            ["Below Standard surcharge", "Extra 6%, or 7% after four or more consecutive months", "When your seller level is Below Standard"],
            ["Item not as described surcharge", "Extra 5%, or 6% after four or more consecutive months", "When the rate is Very High in a category. If you are also Below Standard, only that surcharge applies"],
          ]}
        />
        <h3>The final value fee has two bands</h3>
        <p>The 13.6% rate covers the first $7,500 of a single item’s sale amount. Only the part above $7,500 is charged at 2.35%. This is a marginal rate, like income tax brackets. Most eBay sales are far below $7,500, so for most sellers the rule is simply “13.6%”. The second band matters for car parts, collectables, jewellery and other expensive items.</p>
        <h3>The per-order fee is small, but it adds up</h3>
        <p>Forty cents sounds like nothing. On a $12 item it is 3.3% of the price, on top of the 13.6%. On a low-priced item the per-order fee can decide whether you earn anything at all. Many sellers learn this the hard way when they list low-cost accessories with thin margins.</p>
        <h3>Insertion fees only matter if you list a lot</h3>
        <p>With 250 free listings a month, most small sellers never pay an insertion fee. Sellers who list thousands of items, or who relist often, should include the $0.35 fee in their model. Spread across the sales from those listings, it can still be noticeable if only a few of them sell.</p>
        <h3>Surcharges change the maths fast</h3>
        <p>A Below Standard account pays 6% more on every sale. That moves a 13.6% fee to 19.6%. If your margin was 15%, you are now close to zero. Protecting your seller level protects your margin, so check your level in Seller Hub before you price a new batch of stock.</p>
      </section>

      <section className="ac-section" id="examples">
        <h2>Worked examples with real arithmetic</h2>
        <p>These examples use the eBay.com rates above for a seller without a Store. To keep the sums clear they leave out shipping and sales tax. In your own calculation, include them as the calculator’s fields ask.</p>
        <h3>Example 1: a $50 item that cost $20</h3>
        <ul className="ac-checks">
          <li>Final value fee: $50.00 × 13.6% = $6.80</li>
          <li>Per-order fee: $0.40 (the order is over $10.00)</li>
          <li>Total eBay fees: $6.80 + $0.40 = $7.20</li>
          <li>Profit: $50.00 − $7.20 − $20.00 = $22.80</li>
          <li>Profit margin: $22.80 ÷ $50.00 = 45.6%</li>
        </ul>
        <h3>Example 2: an $8 item that cost $3</h3>
        <ul className="ac-checks">
          <li>Final value fee: $8.00 × 13.6% = $1.09 (rounded)</li>
          <li>Per-order fee: $0.30 (the order is $10.00 or less)</li>
          <li>Total eBay fees: $1.39</li>
          <li>Profit before shipping: $8.00 − $1.39 − $3.00 = $3.61</li>
        </ul>
        <p>This looks fine until you add postage. A cheap item with buyer-paid shipping can still earn little after you pay the carrier. Always finish the sum with shipping.</p>
        <h3>Example 3: a $9,000 item</h3>
        <ul className="ac-checks">
          <li>First band: $7,500 × 13.6% = $1,020.00</li>
          <li>Second band: $1,500 × 2.35% = $35.25</li>
          <li>Per-order fee: $0.40</li>
          <li>Total eBay fees: $1,055.65</li>
        </ul>
        <p>Here the effective rate is about 11.7%, lower than 13.6%, because the top band is charged less.</p>
        <h3>Example 4: the same $50 item when you are Below Standard</h3>
        <ul className="ac-checks">
          <li>Rate: 13.6% + 6% = 19.6%</li>
          <li>Final value fee: $50.00 × 19.6% = $9.80</li>
          <li>Total eBay fees with the per-order fee: $10.20</li>
          <li>Profit: $50.00 − $10.20 − $20.00 = $19.80</li>
        </ul>
        <p>The seller level cost $3.00 on one sale. Over a hundred sales that is $300 gone, for the same products.</p>
        <h3>Example 5: the international fee</h3>
        <p>Selling the $50 item to a buyer outside the US, without eBay International Shipping, adds 1.65% of the sale amount. That is $0.83. It is small per order, but it belongs in the estimate if you ship abroad often.</p>
      </section>

      <AdSlot size="inline" id="tool-longform-mid" />

      <section className="ac-section" id="uk-au">
        <h2>eBay UK and eBay Australia: what is different</h2>
        <p>Do not apply US rates to other marketplaces. The structure is similar, but the numbers, the currency and the tax treatment all change. Here is what eBay’s own fee pages say, checked {checked}.</p>
        <h3>eBay UK</h3>
        <ul className="ac-checks">
          <li>Fees for private sellers differ from business seller fees, and eBay explains private-seller fees in a separate article.</li>
          <li>For business sellers, the page lists final value fees by category. The “Everything else” rate is 12.9%. Several categories are lower, and some have tiers that drop above a price threshold.</li>
          <li>The per-order fee is £0.30 for orders of £10.00 or less and £0.40 for orders over £10.00, with reduced fees in some collectables and home categories.</li>
          <li>Insertion fees depend on your Shop subscription. Without a Shop, additional listings cost 30p each.</li>
          <li>International fees are 1.05% for Eurozone and Northern Europe, 1.8% for the US and Canada and 2.0% for other countries. They do not apply if you are UK-registered and use eBay International Shipping on eligible listings.</li>
          <li>A Below Standard surcharge of 6 percentage points applies, rising to 7 after four or more consecutive months.</li>
          <li>eBay lists a regulatory operating fee of 0.35%.</li>
          <li>The fees on eBay’s page are shown exclusive of VAT.</li>
        </ul>
        <p>For a £50 item in the 12.9% category, the final value fee is £6.45 and the per-order fee is £0.40, so £6.85 before VAT and any regulatory operating fee.</p>
        <h3>eBay Australia</h3>
        <ul className="ac-checks">
          <li>eBay says it is free for Australia-based sellers who are not Pro sellers to sell on eBay.com.au, within the conditions on its fee page. Optional upgrade fees and international fees can still apply.</li>
          <li>Fees on eBay’s Australian page are shown including GST, which is 10%, unless the seller has registered for tax-exempt status with an ABN.</li>
          <li>The fixed fee per order is $0.30 including GST.</li>
          <li>The international sales fee is 3% including GST for Australia-registered sellers when the delivery address is outside Australia.</li>
          <li>The Below Standard surcharge is 5.5% including GST, rising to 6.6% after four or more consecutive months.</li>
          <li>Rates for Pro sellers depend on category. Pick your category in the calculator.</li>
        </ul>
        <p>Whatever the market, the habit is the same: read the fee page for the site you list on, and keep the date you checked it.</p>
      </section>

      <section className="ac-section" id="price-from-margin">
        <h2>How to work out the right selling price</h2>
        <p>Most sellers start from a price they see on eBay, then check if it works. It is faster to work backwards from the profit you need. There are two prices to know.</p>
        <h3>1. The break-even price</h3>
        <p>This is the lowest price where you lose nothing. The formula is:</p>
        <p><strong>Break-even price = (item cost + shipping you pay + per-order fee) ÷ (1 − fee rate)</strong></p>
        <p>With a $20.00 item cost, a 13.6% fee rate and the $0.40 per-order fee: ($20.00 + $0.40) ÷ 0.864 = $23.61. Check it. The fee at $23.61 is $3.21, plus $0.40 per order, leaves $20.00. You get your cost back and nothing more.</p>
        <h3>2. The price for a target margin</h3>
        <p>If you want a 20% profit margin, subtract that 20% from the share you keep: ($20.00 + $0.40) ÷ (1 − 0.136 − 0.20) = $20.40 ÷ 0.664 = $30.72. At that price the fee and per-order fee come to $4.58, so your profit is $30.72 − $4.58 − $20.00 = $6.14, which is 20% of $30.72.</p>
        <p>You can run both prices with our <Link href="/free-tools/ebay-break-even-calculator">break-even price calculator</Link>. To model the effect of a lower final price after a buyer offer, use the <Link href="/free-tools/ebay-best-offer-calculator">Best Offer calculator</Link>.</p>
      </section>

      <section className="ac-section" id="dropshipping">
        <h2>Fees when you dropship</h2>
        <p>Dropshippers have one extra layer: the supplier cost. The correct cost to use is the landed cost, which is the product price plus supplier shipping plus any tax you pay on the purchase.</p>
        <p>Example: the supplier’s product costs $18.00 and its shipping costs $4.00, so the landed cost is $22.00. You list at $40.00 on eBay.com.</p>
        <ul className="ac-checks">
          <li>Final value fee: $40.00 × 13.6% = $5.44</li>
          <li>Per-order fee: $0.40</li>
          <li>Total eBay fees: $5.84</li>
          <li>Net profit: $40.00 − $5.84 − $22.00 = $12.16</li>
          <li>Profit margin: $12.16 ÷ $40.00 = 30.4%</li>
          <li>Return on investment: $12.16 ÷ $22.00 = 55.3%</li>
        </ul>
        <p>Margin tells you how much of each sale is profit. Return on investment tells you how hard your purchase money works. Both matter, and a product can look good on one and poor on the other.</p>
        <p>Remember eBay’s own rule before you start. eBay allows dropshipping only from a wholesale supplier, or of items you own. Buying from another retailer after a sale is not allowed. See eBay’s drop shipping policy page for the current wording.</p>
        <p>Two more costs matter for dropshippers. Refunds and returns are not in a fee calculator, so keep a buffer in your margin. Supplier prices also move, so recheck your landed cost before you relist.</p>
      </section>

      <section className="ac-section" id="lower-fees">
        <h2>Ways to keep your eBay fees lower</h2>
        <p>You cannot change the published rates, but you can change what you pay. These steps are honest and allowed.</p>
        <ul className="ac-checks">
          <li><strong>Protect your seller level.</strong> A Below Standard surcharge adds 6 percentage points on every sale. Ship on time, describe items accurately and answer buyers quickly.</li>
          <li><strong>Choose the right category.</strong> Rates differ by category. Put the item where buyers look for it, but never choose a category just for a lower fee. Wrong categories break the rules and hurt sales.</li>
          <li><strong>Stay inside your free listing allowance.</strong> End listings that never get views instead of paying to relist them.</li>
          <li><strong>Use eBay International Shipping where it applies.</strong> On eBay.com it removes the 1.65% international fee for US-registered sellers.</li>
          <li><strong>Compare a Store subscription with your volume.</strong> A Store costs a monthly fee and can lower per-listing and final value fees. Add up the saving at your real monthly sales. If the saving is smaller than the subscription, skip it.</li>
          <li><strong>Test your ad rate.</strong> Promoted Listings can raise sales, but the ad fee comes out of your margin. Only use a rate your margin can carry.</li>
          <li><strong>Reduce returns.</strong> Clear photos, correct sizes and honest descriptions cut refunds and “not as described” reports.</li>
          <li><strong>Price in the shipping cost.</strong> If you offer free shipping, the shipping cost comes out of your sale price, and the fee is charged on the total. Model both options before you decide.</li>
        </ul>
      </section>

      <section className="ac-section" id="mistakes">
        <h2>Common mistakes this calculator helps you avoid</h2>
        <h3>Using the wrong marketplace</h3>
        <p>A US rate applied to a UK sale gives a wrong answer in the wrong currency. Always select the marketplace first.</p>
        <h3>Forgetting the per-order fee</h3>
        <p>Many quick estimates multiply the price by a percentage and stop. On cheap items the fixed fee can be a large part of the total.</p>
        <h3>Leaving out shipping and packaging</h3>
        <p>Fees are one cost. Postage, packing materials and your time are others. Enter your real shipping cost.</p>
        <h3>Assuming every category has the same rate</h3>
        <p>The 13.6% rate covers most categories, not all. Choose your category in the calculator, and check the official page for categories with special rates.</p>
        <h3>Ignoring surcharges and ads</h3>
        <p>A seller-level surcharge or an ad rate can double your effective fee. If either applies to you, include it.</p>
        <h3>Trusting an old figure</h3>
        <p>eBay updates its fees. A blog post from two years ago may be wrong today. Our figures here are dated, and each links to the official page so you can recheck them.</p>
        <h3>Confusing margin with markup</h3>
        <p>A 50% markup on cost is a 33% margin on price. Decide which number you track and use the same one every time. Our calculator shows margin on the selling price and return on cost, so you can see both.</p>
      </section>

      <section className="ac-section" id="stores">
        <h2>Should you open an eBay Store?</h2>
        <p>A Store subscription adds a monthly cost and changes some fees. The decision is a simple comparison. Take your average monthly sales, work out the fees you pay without a Store, then work out the fees with the Store rates from eBay’s Store fee page. The difference is your saving. If the saving is bigger than the subscription, the Store pays for itself. If you sell only a few items a month, it usually does not.</p>
        <p>Store fees are on a separate eBay page, so this guide does not list them. When you compare, use the current page for your market, and include any extra free listings your plan gives.</p>
      </section>

      <section className="ac-section" id="glossary">
        <h2>eBay fee terms explained</h2>
        <p>Fee pages use words that sound alike. This short glossary keeps them apart.</p>
        <ul className="ac-checks">
          <li><strong>Total sale amount.</strong> The amount the fee percentage is applied to. eBay describes the final value fee as a percentage of the total sale amount, so read its page to see exactly which charges are included for your market.</li>
          <li><strong>Final value fee.</strong> The percentage fee eBay charges when your item sells. It is the largest regular fee.</li>
          <li><strong>Per-order fee.</strong> A fixed fee charged on each order, with one amount for small orders and a higher one for larger orders.</li>
          <li><strong>Insertion fee.</strong> The fee for creating a listing, which only applies after you use up your free listings.</li>
          <li><strong>Payout.</strong> The money eBay pays you after it removes its fees from the buyer’s payment.</li>
          <li><strong>Net profit.</strong> Payout minus your item cost, shipping cost and any other costs of the sale.</li>
          <li><strong>Profit margin.</strong> Net profit divided by the selling price. It tells you what share of each sale you keep.</li>
          <li><strong>ROI (return on investment).</strong> Net profit divided by what you spent to buy the item. It tells you how hard your buying money works.</li>
          <li><strong>Landed cost.</strong> The full cost of getting the item to your door or to the buyer, including product price, supplier shipping and any purchase tax.</li>
          <li><strong>Seller level.</strong> eBay’s rating of your account, based on things like late shipping and cases. Below Standard accounts pay a surcharge.</li>
          <li><strong>Promoted Listings.</strong> Optional ads. You choose an ad rate and pay it on sales that come from the ad.</li>
          <li><strong>eBay International Shipping.</strong> An eBay programme for sending items abroad. On some marketplaces it removes the international fee for eligible listings.</li>
          <li><strong>Store or Shop subscription.</strong> A paid monthly plan that changes some fees and gives more free listings.</li>
        </ul>
        <p>If a word on your fee statement is not on this list, find it on eBay’s own fee page and add the amount to the calculator’s fields before you trust the result.</p>
      </section>

      <section className="ac-section" id="accuracy">
        <h2>How we keep this page accurate</h2>
        <p>Every fee figure on this page comes from eBay’s own fee pages. We note the date we checked them, and the calculator shows which ruleset it uses. We do not fill gaps with guesses. If a fee depends on your category, account or Store, the calculator asks for it, and if we do not have a verified figure, the result says so and asks you to confirm it on eBay’s page.</p>
        <p>Calculators are estimates. Your Seller Hub statement is the final record. If your real fees differ from the result here, compare one order line by line and adjust the inputs. We are an independent site, not affiliated with eBay Inc.</p>
        <p>Looking for more? Try the <Link href="/free-tools/profit-margin-calculator">profit margin calculator</Link>, the <Link href="/free-tools/ebay-shipping-profit-calculator">shipping profit calculator</Link> and the <Link href="/free-tools/ebay-promoted-listings-calculator">Promoted Listings calculator</Link>, or read the <Link href="/learn">Seller Academy</Link>.</p>
      </section>

      <section className="ac-section" id="faq">
        <h2>Frequently asked questions</h2>
        <Faq items={faq} />
      </section>

      <section className="ac-sources" id="fee-sources">
        <h2>Sources</h2>
        <ul>
          <li><a href="https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4822" target="_blank" rel="noopener noreferrer">eBay.com selling fees</a><small> checked {checked}</small></li>
          <li><a href="https://www.ebay.co.uk/help/selling/fees-credits-invoices/selling-fees?id=4809" target="_blank" rel="noopener noreferrer">eBay UK selling fees</a><small> checked {checked}</small></li>
          <li><a href="https://www.ebay.com.au/help/selling/fees-credits-invoices/selling-fees?id=4822" target="_blank" rel="noopener noreferrer">eBay Australia selling fees</a><small> checked {checked}</small></li>
          <li><a href="https://www.ebay.com/help/selling/posting-items/setting-postage-options/drop-shipping?id=4176" target="_blank" rel="noopener noreferrer">eBay drop shipping policy</a><small> checked earlier in December 2026</small></li>
        </ul>
      </section>
    </article>
  );
}
