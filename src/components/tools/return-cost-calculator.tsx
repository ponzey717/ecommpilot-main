"use client";

import { useMemo, useState } from "react";

const num = (v: string) => { const n = Number(v); return Number.isFinite(n) && n >= 0 ? n : 0; };

// Expected cost of returns. Fee credit on refunds varies, so it is an input, not an assumption.
export function ReturnCostCalculator() {
  const [f, setF] = useState({ price: "40", item: "18", out: "4", feeRate: "13.6", fixed: "0.40", rate: "5", ret: "4", recover: "50", credit: "0" });
  const set = (k: keyof typeof f, v: string) => setF((p) => ({ ...p, [k]: v }));
  const r = useMemo(() => {
    const price = num(f.price);
    const fees = (price * num(f.feeRate)) / 100 + num(f.fixed);
    const kept = price - fees - num(f.item) - num(f.out);
    const loss = num(f.out) + num(f.ret) + num(f.item) * (1 - Math.min(100, num(f.recover)) / 100) + fees * (1 - Math.min(100, num(f.credit)) / 100);
    const rate = Math.min(100, num(f.rate)) / 100;
    const expected = (1 - rate) * kept - rate * loss;
    const breakEvenRate = kept + loss > 0 ? (kept / (kept + loss)) * 100 : 0;
    return { fees, kept, loss, expected, breakEvenRate, perOrderCost: kept - expected };
  }, [f]);
  const money = (v: number) => `${v < 0 ? "−" : ""}$${Math.abs(v).toFixed(2)}`;
  const field = (k: keyof typeof f, label: string, pct = false) => (
    <label key={k}>{label}<div>{pct ? null : <span>$</span>}<input inputMode="decimal" value={f[k]} onChange={(e) => set(k, e.target.value)} />{pct ? <span>%</span> : null}</div></label>
  );
  return (
    <section className="hm-check" aria-label="eBay return cost calculator">
      <div className="hm-check-head"><strong>What returns cost you</strong></div>
      <div className="hm-check-fields tool-grid-3">
        {field("price", "Selling price")}{field("item", "Item cost")}{field("out", "Delivery you paid")}
        {field("feeRate", "Fee rate", true)}{field("fixed", "Fixed fee")}{field("rate", "Return rate", true)}
        {field("ret", "Return shipping you pay")}{field("recover", "Returned items you can resell", true)}{field("credit", "Fees eBay credits back", true)}
      </div>
      <dl className="hm-check-result">
        <div className={r.kept > 0 ? "is-good" : "is-bad"}><dt>Profit on a kept order</dt><dd>{money(r.kept)}</dd></div>
        <div className="is-bad"><dt>Loss on a returned order</dt><dd>{money(r.loss)}</dd></div>
        <div className={r.expected > 0 ? "is-good" : "is-bad"}><dt>Average profit per order</dt><dd>{money(r.expected)}</dd></div>
        <div><dt>Returns cost per order</dt><dd>{money(r.perOrderCost)}</dd></div>
        <div><dt>Return rate that wipes out profit</dt><dd>{r.breakEvenRate.toFixed(1)}%</dd></div>
      </dl>
      <p className="hm-check-foot">Enter your own fee rate. How eBay treats fees on a refund can vary, so set “Fees eBay credits back” from your own statement. Use 0% if unsure. Estimates only.</p>
    </section>
  );
}
