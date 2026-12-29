/**
 * @file SiteFooter.tsx
 * @description Portfolio footer with navigation, social links, llms.txt pointer, and email.
 */

import Link from "next/link";
import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import { PortfolioRoute } from "@/constants/routes";
import { SITE_CONFIG } from "@/constants/site";
import { NAV_COPY, NAV_ITEMS } from "@/lib/ui-copy/nav";

/** Global footer component. */
export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="pf-footer">
      <div className="pf-container">
        <div className="pf-footer-grid">
          <div>
            <Link href={PortfolioRoute.HOME} className="pf-brand">
              <span className="pf-monogram">{SITE_CONFIG.MONOGRAM}</span>
              <span className="pf-brand-text">
                <span className="pf-brand-name">{SITE_CONFIG.NAME}</span>
                <span className="pf-brand-role">{SITE_CONFIG.ROLE_PRIMARY}</span>
              </span>
            </Link>
            <p className="pf-footer-tagline">{NAV_COPY.FOOTER_TAGLINE}</p>
          </div>

          <div>
            <span className="pf-eyebrow">{NAV_COPY.FOOTER_EXPLORE}</span>
            <div className="pf-footer-links">
              {NAV_ITEMS.filter((item) => item.href !== PortfolioRoute.HOME).map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
              <Link href={PortfolioRoute.LLMS_TXT}>{NAV_COPY.LLMS_LABEL}</Link>
            </div>
          </div>

          <div>
            <span className="pf-eyebrow">{NAV_COPY.FOOTER_CONNECT}</span>
            <div className="pf-footer-links">
              <a
                href={SITE_CONFIG.GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                aria-label={NAV_COPY.FOOTER_GITHUB_ARIA}
              >
                <Github size={15} style={{ display: "inline", verticalAlign: "-2px" }} />{" "}
                {SITE_CONFIG.ECOSYSTEM_NAME}
              </a>
              <a
                href={SITE_CONFIG.LINKEDIN_URL}
                target="_blank"
                rel="noreferrer"
                aria-label={NAV_COPY.FOOTER_LINKEDIN_ARIA}
              >
                <Linkedin size={15} style={{ display: "inline", verticalAlign: "-2px" }} /> LinkedIn
              </a>
              <a href={SITE_CONFIG.EMAIL_MAILTO} aria-label={NAV_COPY.FOOTER_EMAIL_ARIA}>
                {SITE_CONFIG.EMAIL}{" "}
                <ArrowUpRight size={13} style={{ display: "inline", verticalAlign: "-2px" }} />
              </a>
            </div>
          </div>
        </div>

        <div className="pf-footer-bottom">
          <span>
            © {year} {SITE_CONFIG.NAME}
          </span>
          <span>{NAV_COPY.FOOTER_NOTE}</span>
          <a href="#top">{NAV_COPY.FOOTER_BACK_TOP} ↑</a>
        </div>
      </div>
    </footer>
  );
}
