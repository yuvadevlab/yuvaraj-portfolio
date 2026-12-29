/**
 * @file page.tsx
 * @description Standalone Contact page with copy-email button and Resend form.
 */

import type { Metadata } from "next";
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

      <div className="pf-contact-grid">
        <div className="pf-contact-intro">
          <span className="pf-eyebrow">{CONTACT_COPY.EYEBROW}</span>
          <h1>{CONTACT_COPY.HEADING}</h1>
          <p>{CONTACT_COPY.SUBTITLE}</p>

          <div className="pf-channel-list">
            <div className="pf-channel-card">
              <div>
                <span className="pf-channel-key">{CONTACT_COPY.CHANNELS_EMAIL_LABEL}</span>
                <a href={SITE_CONFIG.EMAIL_MAILTO} className="pf-channel-value">
                  {SITE_CONFIG.EMAIL}
                </a>
              </div>
              <CopyEmailButton />
            </div>

            <div className="pf-channel-card">
              <div>
                <span className="pf-channel-key">{CONTACT_COPY.CHANNELS_AVAILABILITY_LABEL}</span>
                <span className="pf-channel-value">{CONTACT_COPY.CHANNELS_AVAILABILITY_VALUE}</span>
              </div>
            </div>

            <div className="pf-channel-card">
              <div>
                <span className="pf-channel-key">{CONTACT_COPY.CHANNELS_PROFILES_LABEL}</span>
                <div className="pf-profile-links">
                  <a href={SITE_CONFIG.GITHUB_URL} target="_blank" rel="noreferrer">
                    {CONTACT_COPY.CHANNELS_GITHUB}
                  </a>
                  <a href={SITE_CONFIG.LINKEDIN_URL} target="_blank" rel="noreferrer">
                    {CONTACT_COPY.CHANNELS_LINKEDIN}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <p className="pf-contact-note">{CONTACT_COPY.CHANNELS_RESPONSE_NOTE}</p>
        </div>

        <ContactForm />
      </div>
    </div>
  );
}
