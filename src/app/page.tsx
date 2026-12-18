import Link from "next/link";
import { CatalogProductGrid } from "@/components/products/catalog-product-grid";
import { LiveHeroSnapshot } from "@/components/products/live-hero-snapshot";
import { PageShell } from "@/components/site/page-shell";
import { routes } from "@/config/routes";
import { tools, toolPath } from "@/config/tools";

const doors = [
  ["%", "Calculate fees and profit", "Work out what you keep from a sale in the US, UK or Australia.", "/free-tools/ebay-fee-calculator"],
  ["▤", "Learn to sell on eBay", "Plain guides from your first listing to better margins.", routes.learn],
  ["◎", "Find a product to sell", "Researched products with demand, supplier and profit context.", routes.winningProducts],
  ["↗", "See what is selling now", "Published products ranked by recent sold evidence.", routes.trending],
  ["⇄", "Compare US, UK and AU", "See how each marketplace differs before you list.", routes.markets],
  ["▦", "Browse by category", "Explore the catalogue one eBay category at a time.", routes.categories],
] as const;

const featuredTools = ["ebay-fee-calculator", "profit-margin-calculator", "title-length-checker"] as const;

export default function Home() {
  return (
    <PageShell darkHeader>
      <section className="home-hero">
        <div className="site-container home-hero-grid">
          <div className="home-hero-copy">
            <p className="home-overline">Free tools and guides for eBay sellers</p>
            <h1>Everything an eBay seller needs, <span>in one place.</span></h1>
            <p className="home-hero-description">
              Free fee and profit calculators, simple guides and researched product ideas for eBay sellers in the US, UK and Australia. Check the numbers before you list.
            </p>
            <div className="home-hero-actions">
              <Link href="/free-tools/ebay-fee-calculator" className="button button-cyan">Calculate my fees</Link>
              <Link href={routes.learn} className="button button-dark-ghost">Learn to sell</Link>
            </div>
            <p className="home-hero-note">US, UK &amp; AU markets · Free tools · Seller guides</p>
          </div>
          <LiveHeroSnapshot />
        </div>
      </section>

      <section id="start-here" className="home-section home-tools scroll-mt-24">
        <div className="site-container">
          <div className="home-section-head">
            <div>
              <p className="eyebrow">Start here</p>
              <h2>What do you want to do?</h2>
              <p>Pick the job in front of you. Every page is free and needs no account.</p>
            </div>
          </div>
          <div className="home-tool-grid">
            {doors.map(([symbol, title, description, href]) => (
              <Link key={href} href={href} className="home-tool-card">
                <span className="home-tool-symbol" aria-hidden="true">{symbol}</span>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="home-tool-arrow" aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="products" className="home-section home-catalog">
        <div className="site-container">
          <div className="home-section-head">
            <div>
              <p className="eyebrow">Discover &amp; evaluate</p>
              <h2>Winning Products</h2>
              <p>Only published opportunities appear here. Browse by marketplace when product evidence is available.</p>
            </div>
            <Link href={routes.winningProducts} className="home-text-link">View the catalog <span aria-hidden="true">↗</span></Link>
          </div>
          <nav aria-label="Browse by marketplace" className="home-market-tabs">
            <Link href={routes.winningProducts}><span className="home-market-all" aria-hidden="true">◎</span>All markets</Link>
            <Link href="/winning-products/us"><span className="fi fi-us" aria-hidden="true" />US</Link>
            <Link href="/winning-products/uk"><span className="fi fi-gb" aria-hidden="true" />UK</Link>
            <Link href="/winning-products/au"><span className="fi fi-au" aria-hidden="true" />AU</Link>
          </nav>
          <CatalogProductGrid sort="most_sold" limit={3} />
        </div>
      </section>

      <section className="home-section home-tools">
        <div className="site-container">
          <div className="home-section-head">
            <div>
              <p className="eyebrow">Free seller tools</p>
              <h2>Check the numbers yourself.</h2>
              <p>Useful calculations and listing checks, with your own inputs and no sign-in required.</p>
            </div>
            <Link href={routes.freeTools} className="home-text-link">All free tools <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="home-tool-grid">
            {featuredTools.map((slug) => {
              const tool = tools.find((item) => item.slug === slug);
              if (!tool) return null;
              return <Link key={slug} href={toolPath(slug)} className="home-tool-card">
                <span className="home-tool-symbol" aria-hidden="true">{tool.icon}</span>
                <h3>{tool.title}</h3>
                <p>{tool.summary}</p>
                <span className="home-tool-arrow" aria-hidden="true">↗</span>
              </Link>;
            })}
          </div>
        </div>
      </section>

      <section className="home-section home-workflow">
        <div className="site-container">
          <div className="home-section-head">
            <div>
              <p className="eyebrow">How we keep it honest</p>
              <h2>Numbers you can check.</h2>
              <p>Fee results show the schedule they use and when it was last reviewed. Product pages show only evidence we hold. We are an independent site, not affiliated with eBay.</p>
            </div>
            <Link href={routes.about} className="home-text-link">About eCommPilot <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
