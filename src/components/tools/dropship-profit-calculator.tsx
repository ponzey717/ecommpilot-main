"use client";

import { useMemo, useState } from "react";
import { markets, type MarketKey } from "@/components/home/quick-fee-check";
import { calculateOfficialEbayFees } from "@/lib/tools/ebay-fees";

const num = (v: string) => { const n = Number(v); return Number.isFinite(n) && n >= 0 ? n : 0; };

// Dropshipping profit per sale and per month, using the official-rate fee engine.
export function DropshipProfitCalculator() {
  const [market, setMarket] = useState<MarketKey>("US");
  const [f, setF] = useState({ price: "40", ship: "0", supplier: "16", supplierShip: "6", ad: "0", returns: "0", other: "0", units: "50" });
  const set = (k: keyof typeof f, v: string) => setF((p) => ({ ...p, [k]: v }));
  const cfg = markets[market];

  const r = useMemo(() => {
    const landed = num(f.supplier) + num(f.supplierShip) + num(f.other);
    const profitAt = (price: number) => {
      const fees = calculateOfficialEbayFees({ ...cfg.input, itemPrice: price, buyerShipping: num(f.ship), buyerTax: 0, international: false, sellerPerformance: "standard" });
      const base = price + num(f.ship);
      const ad = (base * num(f.ad)) / 100;
      const returnsCost = (landed * num(f.returns)) / 100;
      return { fees: fees.total, ad, returnsCost, profit: base - fees.total - ad - landed - returnsCost, status: fees.status, base };
    };
    const now = profitAt(num(f.price));
    let lo = 0, hi = 100000;
    for (let i = 0; i < 60; i += 1) { const mid = (lo + hi) / 2; if (profitAt(mid).profit >= 0) hi = mid; else lo = mid; }
    return { ...now, landed, breakEven: hi, margin: now.base > 0 ? (now.profit / now.base) * 100 : 0, roi: landed > 0 ? (now.profit / landed) * 100 : 0, monthly: now.profit * num(f.units) };
  }, [cfg, f]);

  const money = (v: number) => `${v < 0 ? "−" : ""}${cfg.symbol}${Math.abs(v).toFixed(2)}`;
  const field = (k: keyof typeof f, label: string, pct = false) => (
    <label key={k}>{label}<div>{pct ? null : <span>{k === "units" ? "#" : cfg.symbol}</span>}<input inputMode="decimal" value={f[k]} onChange={(e) => set(k, e.target.value)} />{pct ? <span>%</span> : null}</div></label>
  );
  return (
    <section className="hm-check" aria-label="eBay dropshipping profit calculator">
      <div className="hm-check-head">
        <strong>Profit per dropshipped sale</strong>
        <div role="group" aria-label="Marketplace" className="hm-check-tabs">
          {(Object.keys(markets) as MarketKey[]).map((key) => (
            <button key={key} type="button" aria-pressed={market === key} onClick={() => setMarket(key)}><span className={`fi ${markets[key].flag}`} aria-hidden="true" />{markets[key].label}</button>
          ))}
        </div>
      </div>
      <div className="hm-check-fields tool-grid-3">
        {field("price", "Selling price")}{field("ship", "Shipping charged to buyer")}{field("supplier", "Supplier price")}
        {field("supplierShip", "Supplier shipping")}{field("other", "Other cost per order")}{field("ad", "Ad rate", true)}
        {field("returns", "Orders lost to returns", true)}{field("units", "Orders per month")}
      </div>
      {r.status === "verified" ? (
        <dl className="hm-check-result">
          <div><dt>eBay fees</dt><dd>{money(r.fees)}</dd></div>
          <div><dt>Ad fee</dt><dd>{money(r.ad)}</dd></div>
          <div className={r.profit > 0 ? "is-good" : "is-bad"}><dt>Profit per sale</dt><dd>{money(r.profit)}</dd></div>
          <div><dt>Margin</dt><dd>{r.margin.toFixed(1)}%</dd></div>
          <div><dt>Return on cost</dt><dd>{r.roi.toFixed(1)}%</dd></div>
          <div><dt>Break-even price</dt><dd>{money(r.breakEven)}</dd></div>
          <div className={r.monthly > 0 ? "is-good" : "is-bad"}><dt>Profit per month</dt><dd>{money(r.monthly)}</dd></div>
        </dl>
      ) : <p className="hm-check-manual">This setup needs the full fee calculator.</p>}
      <p className="hm-check-foot">{cfg.note}. Orders lost to returns means orders where you refund the buyer and cannot recover the item: its cost is spread across all orders. Estimates only. Your eBay statement is the final word.</p>
    </section>
  );
}
