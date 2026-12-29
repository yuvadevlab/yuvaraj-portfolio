/**
 * @file nav.ts
 * @description Centralized navigation, header, and footer UI copy.
 */

import { PortfolioRoute } from "@/constants/routes";

/** Header navigation link item. */
export interface NavItem {
  readonly label: string;
  readonly href: PortfolioRoute;
}

/** Primary top navigation items. */
export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: PortfolioRoute.HOME },
  { label: "Projects", href: PortfolioRoute.PROJECTS },
  { label: "Architecture", href: PortfolioRoute.ARCHITECTURE },
  { label: "About", href: PortfolioRoute.ABOUT },
  { label: "Contact", href: PortfolioRoute.CONTACT },
] as const;

/** Header and footer UI copy catalog. */
export const NAV_COPY = {
  BRAND_ARIA: "Yuvaraj Pattabi home",
  BRAND_ROLE: "software · ai",
  MAIN_NAV_ARIA: "Main navigation",
  THEME_TOGGLE_LIGHT: "Switch to light mode",
  THEME_TOGGLE_DARK: "Switch to dark mode",
  MENU_OPEN_ARIA: "Open navigation menu",
  MENU_CLOSE_ARIA: "Close navigation menu",
  RESUME_LABEL: "Resume",
  FOOTER_TAGLINE: "Thoughtful systems and high-craft interfaces built for production.",
  FOOTER_EXPLORE: "Explore",
  FOOTER_CONNECT: "Connect",
  FOOTER_GITHUB_ARIA: "Yuva DevLab on GitHub",
  FOOTER_LINKEDIN_ARIA: "Yuvaraj Pattabi on LinkedIn",
  FOOTER_EMAIL_ARIA: "Email Yuvaraj Pattabi",
  FOOTER_NOTE: "Pure CSS · W3C Cascade Layers · Zero DB",
  FOOTER_BACK_TOP: "Back to top",
  LLMS_LABEL: "llms.txt",
} as const;
