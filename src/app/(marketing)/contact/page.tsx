/**
 * @file page.tsx
 * @description Lovable-matched Contact page with dot-grid split hero, direct channels, and Resend form.
 */

import type { Metadata } from "next";
import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import { PortfolioRoute } from "@/constants/routes";
import { SITE_CONFIG } from "@/constants/site";
import { ContactForm } from "@/features/contact/components/ContactForm";
import { CopyEmailButton } from "@/features/contact/components/CopyEmailButton";
import { Breadcrumbs } from "@/features/layout/components/Breadcrumbs";
import { CONTACT_COPY } from "@/lib/ui-copy/contact";

export const metadata: Metadata = {
  title: CONTACT_COPY.SEO_TITLE,
  description: CONTACT_COPY.SEO_DESCRIPTION,
  alternates: { canonical: PortfolioRoute.CONTACT },
};

export default function ContactPage() {
  return (
    <div className="pf-container pf-page">
      <Breadcrumbs
        items={[{ label: CONTACT_COPY.BREADCRUMB_CURRENT, href: PortfolioRoute.CONTACT }]}
      />

      <header className="pf-projects-hero">
        <div className="pf-projects-hero-grid">
          <div className="pf-projects-hero-main">
            <span className="pf-eyebrow pf-eyebrow-dash">{CONTACT_COPY.EYEBROW}</span>
            <h1 className="pf-projects-title">
              {CONTACT_COPY.HEADING_LINE_ONE}
              <span className="pf-projects-title-muted">{CONTACT_COPY.HEADING_LINE_TWO}</span>
            </h1>
          </div>
          <p className="pf-projects-subtitle">{CONTACT_COPY.SUBTITLE}</p>
        </div>
      </header>

      <div className="pf-contact-grid">
        <aside className="pf-contact-aside" aria-label={CONTACT_COPY.CHANNELS_ARIA}>
          <div className="pf-channel-card">
            <span className="pf-channel-key">{CONTACT_COPY.CHANNELS_EMAIL_LABEL}</span>
            <a href={SITE_CONFIG.EMAIL_MAILTO} className="pf-channel-email">
              {SITE_CONFIG.EMAIL}
            </a>
            <CopyEmailButton />
          </div>

          <ul className="pf-social-card">
            <li>
              <a
                href={SITE_CONFIG.GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="pf-social-row"
              >
                <Github size={20} className="pf-social-icon" aria-hidden="true" />
                <span className="pf-social-text">
                  <span className="pf-channel-key">{CONTACT_COPY.CHANNELS_GITHUB_LABEL}</span>
                  <span className="pf-social-val">{CONTACT_COPY.CHANNELS_GITHUB_VALUE}</span>
                </span>
                <ArrowUpRight size={16} className="pf-social-arrow" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={SITE_CONFIG.LINKEDIN_URL}
                target="_blank"
                rel="noreferrer"
                className="pf-social-row"
              >
                <Linkedin size={20} className="pf-social-icon" aria-hidden="true" />
                <span className="pf-social-text">
                  <span className="pf-channel-key">{CONTACT_COPY.CHANNELS_LINKEDIN_LABEL}</span>
                  <span className="pf-social-val">{CONTACT_COPY.CHANNELS_LINKEDIN_VALUE}</span>
                </span>
                <ArrowUpRight size={16} className="pf-social-arrow" aria-hidden="true" />
              </a>
            </li>
          </ul>

          <div className="pf-avail-card">
            <p className="pf-avail-card-title">
              <span className="pf-status-dot-wrap" aria-hidden="true">
                <span className="pf-status-dot-ping" />
                <span className="pf-status-dot" />
              </span>
              {CONTACT_COPY.CHANNELS_AVAILABILITY_TITLE}
            </p>
            <p className="pf-avail-card-sub">{CONTACT_COPY.CHANNELS_AVAILABILITY_SUB}</p>
          </div>
        </aside>

        <ContactForm />
      </div>
    </div>
  );
}
