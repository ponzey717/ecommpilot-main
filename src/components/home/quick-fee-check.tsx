"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { calculateOfficialEbayFees, type OfficialFeeInput } from "@/lib/tools/ebay-fees";

// A small, real calculator for the homepage. It uses the same official-rate rules as the full fee calculator.
export const markets = {
  US: { label: "US", flag: "fi-us", symbol: "$", note: "eBay.com, most categories, no Store", input: { market: "US", persona: "standard", category: "most" } },
  UK: { label: "UK", flag: "fi-gb", symbol: "£", note: "eBay UK, business seller, everything else", input: { market: "UK", persona: "uk-business", category: "everything" } },
  AU: { label: "AU", flag: "fi-au", symbol: "A$", note: "eBay Australia, Pro Starter, general categories", input: { market: "AU", persona: "au-pro-starter", category: "tier2" } },
} as const satisfies Record<string, { label: string; flag: string; symbol: string; note: string; input: Pick<OfficialFeeInput, "market" | "persona" | "category"> }>;

export type MarketKey = keyof typeof markets;
const money = (value: number, symbol: string) => `${value < 0 ? "−" : ""}${symbol}${Math.abs(value).toFixed(2)}`;
const toNumber = (value: string) => { const n = Number(value); return Number.isFinite(n) && n >= 0 ? n : 0; };

export function QuickFeeCheck() {
  const [market, setMarket] = useState<MarketKey>("US");
  const [price, setPrice] = useState("40");
  const [cost, setCost] = useState("18");
  const [ship, setShip] = useState("4");
  const config = markets[market];

  const result = useMemo(() => {
    const itemPrice = toNumber(price);
    const fees = calculateOfficialEbayFees({ ...config.input, itemPrice, buyerShipping: 0, buyerTax: 0, international: false, sellerPerformance: "standard" });
    const landed = toNumber(cost) + toNumber(ship);
    const payout = itemPrice - fees.total;
    const profit = payout - landed;
    return { fees, payout, profit, margin: itemPrice > 0 ? (profit / itemPrice) * 100 : 0, roi: landed > 0 ? (profit / landed) * 100 : 0 };
  }, [config, price, cost, ship]);

  const good = result.profit > 0;
  return (
    <div className="hm-check" aria-label="Quick eBay fee check">
      <div className="hm-check-head">
        <strong>Quick fee check</strong>
        <div role="group" aria-label="Marketplace" className="hm-check-tabs">
          {(Object.keys(markets) as MarketKey[]).map((key) => (
            <button key={key} type="button" aria-pressed={market === key} onClick={() => setMarket(key)}>
              <span className={`fi ${markets[key].flag}`} aria-hidden="true" />{markets[key].label}
            </button>
          ))}
        </div>
      </div>
      <div className="hm-check-fields">
        <label>Selling price<div><span>{config.symbol}</span><input inputMode="decimal" value={price} onChange={(e) => setPrice(e.target.value)} /></div></label>
        <label>Item cost<div><span>{config.symbol}</span><input inputMode="decimal" value={cost} onChange={(e) => setCost(e.target.value)} /></div></label>
        <label>Shipping cost<div><span>{config.symbol}</span><input inputMode="decimal" value={ship} onChange={(e) => setShip(e.target.value)} /></div></label>
      </div>
      {result.fees.status === "verified" ? (
        <dl className="hm-check-result">
          <div><dt>eBay fees</dt><dd>{money(result.fees.total, config.symbol)}</dd></div>
          <div><dt>You receive</dt><dd>{money(result.payout, config.symbol)}</dd></div>
          <div className={good ? "is-good" : "is-bad"}><dt>Profit</dt><dd>{money(result.profit, config.symbol)}</dd></div>
          <div><dt>Margin</dt><dd>{result.margin.toFixed(1)}%</dd></div>
        </dl>
      ) : <p className="hm-check-manual">This setup needs the full calculator.</p>}
      <p className="hm-check-foot">{config.note}. Shipping charged to the buyer, tax, ads and Stores are in the <Link href="/free-tools/ebay-fee-calculator">full calculator</Link>.</p>
    </div>
  );
}
