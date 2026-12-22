// Country hubs. A country appears here only when its fee guide is written and checked against eBay's own page.
export type Country = {
  slug: "us" | "uk" | "au" | "ca";
  name: string;
  site: string;
  flag: string;
  currency: string;
  calculator: boolean; // the fee calculator engine covers this market
  guideSlugs: string[]; // guides shown when live
  intro: string;
};

export const countries: Country[] = [
  { slug: "us", name: "United States", site: "eBay.com", flag: "fi-us", currency: "USD", calculator: true,
    intro: "Most categories pay a percentage of the order total plus a small fixed fee per order. These guides and tools use eBay.com rules.",
    guideSlugs: ["ebay-fees-explained", "ebay-final-value-fees-by-category", "how-to-sell-on-ebay", "ebay-store-subscription", "ebay-sales-tax", "ebay-payouts", "ebay-seller-hub-explained", "ebay-top-rated-seller"] },
  { slug: "uk", name: "United Kingdom", site: "eBay.co.uk", flag: "fi-gb", currency: "GBP", calculator: true,
    intro: "Private sellers and business sellers are treated differently, and VAT matters for business sellers. These guides use eBay UK pages.",
    guideSlugs: ["ebay-fees-uk", "how-to-sell-on-ebay-uk", "ebay-vat-uk", "ebay-store-subscription-uk"] },
  { slug: "au", name: "Australia", site: "eBay.com.au", flag: "fi-au", currency: "AUD", calculator: true,
    intro: "Selling is free for many Australia-based sellers, and Pro plans apply above a sales limit. GST is included in fees. These guides use eBay Australia pages.",
    guideSlugs: ["ebay-fees-australia", "how-to-sell-on-ebay-australia", "ebay-dropshipping-australia"] },
  { slug: "ca", name: "Canada", site: "eBay.ca", flag: "fi-ca", currency: "CAD", calculator: false,
    intro: "Canada has its own fee page and Store levels. The fee calculator does not cover Canada yet, so use the guides and check your own statement.",
    guideSlugs: ["ebay-fees-canada", "how-to-sell-on-ebay-canada"] },
];

export const getCountry = (slug: string) => countries.find((c) => c.slug === slug);
