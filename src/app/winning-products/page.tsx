import type { Metadata } from "next";
import { CatalogQueryForm } from "@/components/products/catalog-query-form";
import { MarketFilter } from "@/components/products/market-filter";
import { CatalogProductGrid } from "@/components/products/catalog-product-grid";
import { PageHero } from "@/components/site/page-hero";
import { PageShell } from "@/components/site/page-shell";
import {
  hasPublicCatalogQuery,
  parsePublicCatalogCursor,
  parsePublicCatalogFilters,
} from "@/lib/catalog-filters";
import { buildMetadata } from "@/lib/seo/metadata";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}): Promise<Metadata> {
  const params = await searchParams;
  return buildMetadata({
    title: "Winning Products for eBay Dropshippers",
    description:
      "Browse eCommPilot Winning Products across the US, UK and Australia with sales, supplier, delivery and profit context.",
    path: "/winning-products",
    noIndex: hasPublicCatalogQuery(params),
  });
}

export default async function WinningProductsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const parsedFilters = parsePublicCatalogFilters(params);
  const filters = { ...parsedFilters, category: undefined };
  const cursor = parsePublicCatalogCursor(params.cursor);
  return (
    <PageShell darkHeader>
      <PageHero
        eyebrow="Product ideas"
        badge="US · UK · AU"
        title="Product ideas that already sell on eBay."
        description="A winning product is an item that sells well on eBay and still leaves you a profit. Each idea shows sales, supplier, delivery and profit, so you can decide quickly."
      />
      <section className="py-12 md:py-16">
        <div className="site-container">
          <MarketFilter filters={filters} />
          <CatalogQueryForm
            categories={[]}
            filters={{ ...filters, category: undefined }}
          />
          <div className="mt-6"><CatalogProductGrid
            search={filters.search}
            minimumProfitBand={filters.profit}
            minimumSales30d={filters.sales}
            maximumDeliveryDays={filters.delivery}
            freshnessHours={filters.freshness}
            supplier={filters.supplier}
            sort={filters.sort}
            cursor={cursor}
          /></div>
        </div>
      </section>
    </PageShell>
  );
}
