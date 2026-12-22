import Link from "next/link";
import { CatalogProductGrid } from "@/components/products/catalog-product-grid";
import { PageShell } from "@/components/site/page-shell";
import { QuickFeeCheck } from "@/components/home/quick-fee-check";
import { ToolCover } from "@/components/tools/tool-cover";
import { CoverArt } from "@/components/learn/cover-art";
import { routes } from "@/config/routes";
import { liveTools, toolPath } from "@/config/tools";
import { topicLabel } from "@/config/academy";
import { buildMetadata } from "@/lib/seo/metadata";
import { getPublishedAcademyGuides } from "@/lib/api/seller-academy";

export const dynamic = "force-dynamic";

export const metadata = buildMetadata({
  title: "eBay Seller Tools: Free Fee, Profit and Break-Even Calculators",
  description: "Free eBay seller tools: fee, profit and break-even calculators, plain guides and researched product ideas for the US, UK and Australia. No sign-up.",
  path: "/",
});

const pathSteps = [
  { title: "Learn the basics", text: "Plain guides from first listing to better margins.", href: routes.learn },
  { title: "Check your fees", text: "See what eBay takes and what you keep.", href: "/free-tools/ebay-fee-calculator" },
  { title: "Price for profit", text: "Find the lowest price that still pays you.", href: "/free-tools/ebay-break-even-calculator" },
  { title: "Find a product", text: "Browse researched products by market.", href: routes.winningProducts },
  { title: "Write the title", text: "Stay inside the 80-character limit.", href: "/free-tools/title-length-checker" },
] as const;

const marketCards = [
  { code: "us", flag: "fi-us", name: "United States", site: "eBay.com", text: "Fees in dollars, 13.6% on most categories.", href: "/winning-products/us" },
  { code: "uk", flag: "fi-gb", name: "United Kingdom", site: "eBay.co.uk", text: "Private sellers can sell fee-free. Business fees in pounds.", href: "/winning-products/uk" },
  { code: "au", flag: "fi-au", name: "Australia", site: "eBay.com.au", text: "Free for eligible non-Pro sellers. GST built in.", href: "/winning-products/au" },
] as const;

const faqs = [
  ["What is eCommPilot?", "eCommPilot is a free resource for eBay sellers. It has fee and profit calculators, plain guides and researched product ideas for the US, UK and Australia. You do not need an account."],
  ["Is the eBay fee calculator accurate?", "It uses the fee rules published on eBay’s own fee pages for the market you pick, and shows the date they were reviewed. It is an estimate. Your Seller Hub statement is the final record."],
  ["Can I use eCommPilot if I dropship?", "Yes. Use the profit calculator with your landed cost, which is the product price plus supplier shipping. Remember that eBay allows dropshipping only from a wholesale supplier, or of items you own."],
  ["Is it free?", "Yes. Every tool and guide is free to use. Some links may be affiliate links, which can pay us a commission at no extra cost to you."],
  ["Is eCommPilot part of eBay?", "No. eCommPilot is an independent site and is not affiliated with, endorsed by or sponsored by eBay Inc."],
] as const;

export default async function Home() {
  const tools = liveTools();
  const guides = (await getPublishedAcademyGuides()).slice(0, 3);
  const showcase = tools.slice(0, 6);
  return (
    <PageShell darkHeader>
      <section className="hm-hero">
        <div className="site-container hm-hero-grid">
          <div className="hm-hero-copy">
            <h1>Free eBay seller tools, <span>all in one place.</span></h1>
            <p>Free eBay calculators for fees, profit and break-even, plus simple guides and researched product ideas for eBay sellers in the US, UK and Australia. Check the numbers before you list.</p>
            <div className="hm-hero-actions">
              <Link href="/free-tools/ebay-fee-calculator" className="button button-cyan">Calculate my fees</Link>
              <Link href={routes.learn} className="button button-dark-ghost">Learn to sell</Link>
            </div>
            <ul className="hm-trust" aria-label="Why sellers use eCommPilot">
              <li>{tools.length} free tools</li><li>US, UK and AU rules</li><li>No sign-up</li><li>Sources on every fee</li>
            </ul>
          </div>
          <QuickFeeCheck />
        </div>
      </section>

      <section id="start-here" className="hm-section scroll-mt-24">
        <div className="site-container">
          <div className="hm-head"><h2>What do you want to do?</h2><p>Follow the path, or jump to the step you need. Every page is free.</p></div>
          <ol className="hm-path">
            {pathSteps.map((step, index) => (
              <li key={step.href}>
                <Link href={step.href}>
                  <span className="hm-path-num" aria-hidden="true">{index + 1}</span>
                  <strong>{step.title}</strong>
                  <small>{step.text}</small>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="hm-section hm-section-tint">
        <div className="site-container">
          <div className="hm-head hm-head-row"><div><h2>Free tools that do the maths</h2><p>Use your own numbers. Results show the rule behind them.</p></div><Link href={routes.freeTools} className="home-text-link">All {tools.length} tools <span aria-hidden="true">↗</span></Link></div>
          <div className="hm-tools">
            {showcase.map((tool) => (
              <Link key={tool.slug} href={toolPath(tool.slug)} className="hm-tool">
                <ToolCover slug={tool.slug} />
                <div><h3>{tool.title}</h3><p>{tool.summary}</p></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="hm-section">
        <div className="site-container">
          <div className="hm-head"><h2>Choose your eBay market</h2><p>Fees, tax and rules differ by site. Start with the one you sell on.</p></div>
          <div className="hm-markets">
            {marketCards.map((market) => (
              <Link key={market.code} href={market.href} className="hm-market">
                <span className={`fi ${market.flag} hm-market-flag`} aria-hidden="true" />
                <div><h3>{market.name}</h3><small>{market.site}</small><p>{market.text}</p></div>
                <span className="hm-market-go" aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="hm-section hm-section-tint">
        <div className="site-container">
          <div className="hm-head hm-head-row"><div><h2>Seller Academy</h2><p>Step-by-step guides with sources. A new guide goes live every few days.</p></div><Link href={routes.learn} className="home-text-link">Open the Academy <span aria-hidden="true">↗</span></Link></div>
          {guides.length > 0 ? (
            <div className="ac-cards">
              {guides.map((guide) => (
                <Link key={guide.slug} href={`/learn/${guide.slug}`} className="ac-card">
                  <CoverArt topic={guide.topic} slug={guide.slug} className="ac-card-art" />
                  <div className="ac-card-body"><span className="ac-tag">{topicLabel(guide.topic)}</span><h3>{guide.title}</h3><p>{guide.description}</p><span className="ac-meta">{guide.readingMinutes} min read</span></div>
                </Link>
              ))}
            </div>
          ) : <p className="ac-empty">The first guides are being finished. Until then, the tools above already work.</p>}
        </div>
      </section>

      <section id="products" className="hm-section">
        <div className="site-container">
          <div className="hm-head hm-head-row"><div><h2>Winning products</h2><p>Only published products with evidence appear here.</p></div><Link href={routes.winningProducts} className="home-text-link">View the catalog <span aria-hidden="true">↗</span></Link></div>
          <CatalogProductGrid sort="most_sold" limit={3} />
        </div>
      </section>

      <section className="hm-section hm-section-tint">
        <div className="site-container hm-text">
          <article>
            <h2>Free eBay seller tools built around real numbers</h2>
            <p>Selling on eBay is easy to start and hard to price. Between the final value fee, the per-order fee, shipping, tax and your own costs, it is not obvious what a sale really earns. eCommPilot puts the sums in front of you. Pick your marketplace, type your price and costs, and see the fees, your payout and your profit.</p>
            <h3>Free eBay calculators for fees, profit and returns</h3>
            <p>Our <Link href="/free-tools/ebay-fee-calculator">eBay fee calculator</Link> covers the US, UK and Australia, and more marketplaces, with the official rates and the date we checked them. The <Link href="/free-tools/profit-margin-calculator">eBay profit calculator</Link> adds your item cost and shipping so you see margin and return on cost. The <Link href="/free-tools/ebay-break-even-calculator">break-even calculator</Link> tells you the lowest price that does not lose money.</p>
            <h3>Guides for new and growing eBay sellers</h3>
            <p>The <Link href={routes.learn}>Seller Academy</Link> explains how to sell on eBay in plain words: fees, listings, shipping, returns and finding products. Each guide cites eBay’s own pages and shows the date we checked them, so you can trust the figures and recheck them when rules change.</p>
            <h3>Product ideas with evidence</h3>
            <p>The <Link href={routes.winningProducts}>Winning Products</Link> catalogue lists products only when we hold evidence. Missing facts stay missing. We never fill gaps with guesses, so a number you see has a source.</p>
            <h3>Made for sellers who dropship</h3>
            <p>If you dropship, check your landed cost and your margin before you list. eBay allows dropshipping only from a wholesale supplier, or of items you own, so choose suppliers carefully.</p>
          </article>
          <aside>
            <h2>Common questions</h2>
            {faqs.map(([q, a]) => (
              <details key={q}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </aside>
        </div>
      </section>

      <section className="hm-cta">
        <div className="site-container hm-cta-inner">
          <h2>Check one sale before you list it.</h2>
          <Link href="/free-tools/ebay-fee-calculator" className="button button-cyan">Open the fee calculator</Link>
        </div>
      </section>
    </PageShell>
  );
}
