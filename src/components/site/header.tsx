import { Logo } from "./logo";
import { routes } from "@/config/routes";
import { NavLink } from "./nav-link";

const links = [
  ["Free Tools", routes.freeTools],
  ["Guides", routes.learn],
  ["Product Ideas", routes.winningProducts],
  ["Countries", routes.markets],
  ["Start Here", routes.startHere],
] as const;

export function SiteHeader({ dark = false }: { dark?: boolean }) {
  const textClass = "text-slate-600 hover:text-[var(--blue)]";
  return (
    <header className="header-light" data-page-hero={dark ? "dark" : "light"}>
      <div className="site-container flex min-h-[72px] items-center justify-between gap-2 sm:gap-5">
        <Logo priority />
        <nav className="hidden items-center gap-6 xl:flex" aria-label="Primary navigation">
          {links.map(([label, href]) => (
            <NavLink key={href} href={href} className={"text-sm font-bold transition " + textClass} activeClassName="!text-[var(--blue)]">{label}</NavLink>
          ))}
        </nav>
        <details className="relative xl:hidden">
          <summary className="menu-button" aria-label="Navigation menu"><span></span><span></span><span></span></summary>
          <nav className="mobile-menu" aria-label="Mobile navigation">
            {links.map(([label, href]) => (
              <NavLink key={href} href={href} className="mobile-menu-link" activeClassName="bg-[var(--surface-soft)] !text-[var(--blue)]">{label}</NavLink>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
