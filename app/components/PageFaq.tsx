import React from "react";
import Link from "next/link";
import { SITE_URL } from "@/lib/business";

export type Faq = { q: string; a: string };
export type RelatedLink = { href: string; label: string };

/**
 * Visible FAQ list plus matching FAQPage JSON-LD, so the schema always
 * mirrors what visitors can read on the page.
 */
export function PageFaq({ faqs, title = "Frequently Asked Questions" }: { faqs: Faq[]; title?: string }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <section className="bg-white p-6 sm:p-8 rounded-2xl border border-[rgba(198,161,91,0.25)] shadow-sm space-y-4">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <h2 className="font-playfair text-2xl font-bold text-[#0B0B0B]">{title}</h2>
      <div className="space-y-4 text-sm text-[#2A2A2A] leading-relaxed">
        {faqs.map((f, i) => (
          <div key={i} className="space-y-1">
            <h3 className="font-semibold text-[#0B0B0B]">{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/** A short row of links to closely related Lahore pages. */
export function RelatedPages({ links, title = "Related in Lahore" }: { links: RelatedLink[]; title?: string }) {
  return (
    <nav aria-label={title} className="space-y-3">
      <h2 className="font-playfair text-xl font-bold text-[#0B0B0B]">{title}</h2>
      <div className="flex flex-wrap gap-2 text-sm">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="px-4 py-2 rounded-full bg-white border border-[#E5DED2] hover:border-[#8B1E2D] hover:text-[#8B1E2D] transition-colors"
          >
            {l.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

/** BreadcrumbList JSON-LD from Home down to the current page. */
export function BreadcrumbJsonLd({ items }: { items: { name: string; path: string }[] }) {
  const base = SITE_URL;
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.path === "/" ? base : `${base}${it.path}`,
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}
