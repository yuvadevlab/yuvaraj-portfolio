/**
 * @file Breadcrumbs.tsx
 * @description Shared lowercase breadcrumb navigation with embedded BreadcrumbList JSON-LD schema.
 */

import Link from "next/link";
import { PortfolioRoute } from "@/constants/routes";
import { buildBreadcrumbSchema, JsonLdScript } from "@/lib/seo/json-ld";

export interface BreadcrumbItem {
  readonly label: string;
  readonly href?: string;
}

const HOME_LABEL = "/home";

/** Renders unified breadcrumb navigation and structured data at a fixed top offset across pages. */
export function Breadcrumbs({ items }: { items: readonly BreadcrumbItem[] }) {
  const trail: readonly { readonly label: string; readonly href?: string }[] = [
    { label: HOME_LABEL, href: PortfolioRoute.HOME },
    ...items,
  ];

  const schemaItems = trail.map((item) => ({
    name: item.label.toLowerCase(),
    path: item.href ?? PortfolioRoute.HOME,
  }));

  return (
    <>
      <JsonLdScript data={buildBreadcrumbSchema(schemaItems)} />
      <nav className="pf-breadcrumb" aria-label="Breadcrumb">
        {trail.map((item, idx) => {
          const isLast = idx === trail.length - 1;
          return (
            <span key={`${item.label}-${idx}`} className="pf-breadcrumb-item">
              {idx > 0 ? (
                <span className="pf-breadcrumb-sep" aria-hidden="true">
                  /
                </span>
              ) : null}
              {item.href && !isLast ? (
                <Link href={item.href}>{item.label.toLowerCase()}</Link>
              ) : (
                <span className="pf-breadcrumb-current" aria-current={isLast ? "page" : undefined}>
                  {item.label.toLowerCase()}
                </span>
              )}
            </span>
          );
        })}
      </nav>
    </>
  );
}
