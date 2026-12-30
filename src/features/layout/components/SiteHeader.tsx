/**
 * @file SiteHeader.tsx
 * @description Sticky portfolio navigation header with active route state and mobile drawer.
 */

"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { PortfolioRoute } from "@/constants/routes";
import { SITE_CONFIG } from "@/constants/site";
import { NAV_COPY, NAV_ITEMS } from "@/lib/ui-copy/nav";
import { ThemeToggle } from "@/features/layout/components/ThemeToggle";

/** Primary sticky site header with responsive mobile menu. */
export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isRouteActive = (href: PortfolioRoute): boolean => {
    if (href === PortfolioRoute.HOME) return pathname === PortfolioRoute.HOME;
    return pathname.startsWith(href);
  };

  return (
    <header className="pf-header">
      <div className="pf-container pf-header-inner">
        <Link
          href={PortfolioRoute.HOME}
          className="pf-brand"
          aria-label={NAV_COPY.BRAND_ARIA}
          onClick={() => setMenuOpen(false)}
        >
          <span className="pf-monogram">{SITE_CONFIG.MONOGRAM}</span>
          <span className="pf-brand-text">
            <span className="pf-brand-name">{SITE_CONFIG.NAME}</span>
            <span className="pf-brand-role">{NAV_COPY.BRAND_ROLE}</span>
          </span>
        </Link>

        <nav className="pf-nav" aria-label={NAV_COPY.MAIN_NAV_ARIA}>
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`pf-nav-link${isRouteActive(item.href) ? " pf-nav-link-active" : ""}`}
            >
              {item.label}
              <span className="pf-nav-route">{item.href}</span>
            </Link>
          ))}
        </nav>

        <div className="pf-header-actions">
          <ThemeToggle />
          <Link href={PortfolioRoute.CONTACT} className="pf-btn pf-btn-dark pf-resume-btn">
            {NAV_COPY.RESUME_LABEL}
            <ArrowUpRight size={16} />
          </Link>
          <button
            type="button"
            className="pf-icon-btn pf-menu-btn"
            aria-label={menuOpen ? NAV_COPY.MENU_CLOSE_ARIA : NAV_COPY.MENU_OPEN_ARIA}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <nav
        className={`pf-mobile-drawer${menuOpen ? " pf-mobile-drawer-open" : ""}`}
        aria-label={NAV_COPY.MAIN_NAV_ARIA}
      >
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`pf-nav-link${isRouteActive(item.href) ? " pf-nav-link-active" : ""}`}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
            <span className="pf-nav-route">{item.href}</span>
          </Link>
        ))}
      </nav>
    </header>
  );
}
