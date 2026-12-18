import Link from "next/link";
import { Logo } from "./logo";
import { routes } from "@/config/routes";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--border)] bg-white">
      <div className="site-container grid gap-10 py-12 md:grid-cols-[1.35fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-md text-sm leading-6 text-[var(--muted)]">
            Free eBay fee and profit tools, plain seller guides and researched
            product ideas for sellers in the US, UK and Australia.
          </p>
        </div>
        <div>
          <p className="footer-heading">Platform</p>
          <div className="mt-4 grid gap-3 text-sm text-[var(--muted)]">
            <Link href={routes.winningProducts}>Winning Products</Link>
            <Link href={routes.trending}>What&apos;s Trending</Link>
            <Link href={routes.markets}>Markets</Link>
            <Link href={routes.categories}>Categories</Link>
          </div>
        </div>
        <div>
          <p className="footer-heading">Resources</p>
          <div className="mt-4 grid gap-3 text-sm text-[var(--muted)]">
            <Link href={routes.freeTools}>Free eBay Tools</Link>
            <Link href={routes.learn}>Seller Academy</Link>
          </div>
        </div>
        <div>
          <p className="footer-heading">Company</p>
          <div className="mt-4 grid gap-3 text-sm text-[var(--muted)]">
            <Link href={routes.about}>About</Link>
            <Link href={routes.contact}>Contact</Link>
            <Link href={routes.privacy}>Privacy</Link>
            <Link href={routes.terms}>Terms</Link>
            <Link href={routes.dataDeletion}>Data Deletion</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-[var(--border)]">
        <div className="site-container flex flex-col gap-2 py-5 text-xs text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 eCommPilot. All rights reserved.</p>
          <p>eCommPilot is an independent site and is not affiliated with, endorsed by or sponsored by eBay Inc. Some links may be affiliate links; we may earn a commission at no extra cost to you.</p>
        </div>
      </div>
    </footer>
  );
}
