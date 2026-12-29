/**
 * @file layout.tsx
 * @description Root Next.js layout importing master stylesheet, SEO defaults, and theme script.
 */

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { getSiteUrl, SITE_CONFIG, StorageKey, ThemeMode } from "@/constants/site";
import { HOME_COPY } from "@/lib/ui-copy/home";
import "@/styles/index.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: HOME_COPY.SEO_TITLE,
    template: `%s`,
  },
  description: HOME_COPY.SEO_DESCRIPTION,
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: HOME_COPY.SEO_TITLE,
    description: HOME_COPY.SEO_DESCRIPTION,
    url: siteUrl,
    siteName: SITE_CONFIG.NAME,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_COPY.SEO_TITLE,
    description: HOME_COPY.SEO_DESCRIPTION,
  },
};

const themeInitScript = `try{var t=localStorage.getItem(${JSON.stringify(StorageKey.THEME)});if(t===${JSON.stringify(ThemeMode.DARK)}){document.documentElement.classList.add(${JSON.stringify(ThemeMode.DARK)});}}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-brand="portfolio"
      data-theme="portfolio"
      className={`${geist.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body id="top">{children}</body>
    </html>
  );
}
