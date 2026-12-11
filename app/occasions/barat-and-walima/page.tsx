import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getSanityProducts } from "@/sanity/lib/fetch";
import ProductCard from "../../components/ProductCard";
import { Sparkles, Truck, Camera, MessageCircle, HelpCircle, Calendar } from "lucide-react";
import { SITE_URL } from "@/lib/business";
import { withSeo } from "@/lib/seo";
import { RelatedPages, BreadcrumbJsonLd } from "../../components/PageFaq";

export const metadata: Metadata = withSeo("/occasions/barat-and-walima", {
  title: {
    absolute: "Barat & Walima Flowers in Lahore | Bouquets & Décor",
  },
  description: "Bridal bouquets, stage flowers, car décor and mehndi jewellery for barat and walima in Lahore. Book early. Fresh flowers made to your theme.",
  alternates: {
    canonical: `${SITE_URL}/occasions/barat-and-walima`,
  },
  openGraph: {
    title: "Barat & Walima Flowers in Lahore | Bouquets & Décor",
    description: "Bridal bouquets, stage flowers, car décor and mehndi jewellery for barat and walima in Lahore. Book early. Fresh flowers made to your theme.",
    url: `${SITE_URL}/occasions/barat-and-walima`,
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Barat & Walima Flowers in Lahore | Bouquets & Décor",
      },
    ],
  }
});

const GUIDE_TITLE = "Planning Flowers for Barat and Walima in Lahore";
const GUIDE: [string, string][] = [
  ["What families usually order", "Common choices are the bridal bouquet, gajray for the bride, haar for the groom and stage or entrance flowers for the venue. If you are unsure what a function needs, tell us the event, the number of guests and the colour theme and we will suggest a combination."],
  ["Book early and confirm details", "Wedding dates fill up quickly. Message us on WhatsApp with the date, venue and the pieces you need so we can confirm availability. For decor work we send a quote before you pay, and final pricing depends on the venue, size and flower selection."],
  ["Deliveries to homes and venues", "We deliver to homes, marquees and banquet halls across listed Lahore areas between 9 AM and 1 AM. Share the hall name and the hour you need the flowers, not only the address, so the rider can plan around your programme."],
  ["Payment", "We accept bank transfer, JazzCash, EasyPaisa and international cards. Cash on Delivery is not available."],
];

export default async function BaratAndWalimaPage() {
  const allProducts = await getSanityProducts();
  const weddingProducts = allProducts.filter(p => 
    p.category === "Wedding Décor" || 
    (p.occasion && p.occasion.includes("Wedding"))
  );

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How early should I book?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "In wedding season, as early as you can to guarantee availability and specific floral themes."
        }
      }
    ]
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-12 bg-[#F8F3EA] text-[#2A2A2A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs text-[#777777] flex items-center gap-2">
        <Link href="/" className="hover:text-[#0B0B0B] transition-colors">Home</Link>
        <span>/</span>
        <span className="text-[#777777]">Occasions</span>
        <span>/</span>
        <span className="text-[#8B1E2D] font-semibold">Barat & Walima</span>
      </nav>

      {/* Hero Category Banner (Section 5 Standard) */}
      <section className="bg-[#0B0B0B] p-8 sm:p-12 rounded-2xl border border-[rgba(198,161,91,0.25)] shadow-xl relative overflow-hidden">
        <div className="max-w-3xl relative z-10 space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8B1E2D]/20 text-[#C6A15B] border border-[#8B1E2D] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#C6A15B]" />
            Wedding Floral Services
          </span>

          <h1 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Flowers for Barat and Walima in Lahore
          </h1>

          <p className="text-[#F8F3EA]/85 text-xs sm:text-sm leading-relaxed font-light">
          <strong>Yes, we make flowers for barat and walima in Lahore: the bride&apos;s bouquet, garlands, gajray and car flowers. Book on WhatsApp with your date and venue.</strong> 
            From the bride's bouquet to the car that takes her home, we make the flowers for each function. Tell us your colours, the day and the venue, and we'll quote you.
          </p>

          <div className="flex flex-wrap gap-4 pt-2 text-xs text-white/80">
            <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-[#C6A15B]" /> Setup at your home or venue</span>
            <span className="flex items-center gap-1.5"><Camera className="w-4 h-4 text-[#C6A15B]" /> Photo on WhatsApp before it leaves</span>
            <a 
              href="https://wa.me/923104225974?text=Hello%20Lahore%20Bouquet!%20I%20would%20like%20to%20quote%20for%20Barat/Walima%20flowers."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[#C6A15B] font-semibold hover:underline"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" /> Get Wedding Quote on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* We can do */}
      <section className="bg-white p-6 sm:p-8 rounded-2xl border border-[rgba(198,161,91,0.25)] shadow-sm space-y-4">
        <h2 className="font-playfair text-xl font-bold text-[#0B0B0B]">We can do</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 text-xs text-[#2A2A2A] text-center">
          <div className="p-3.5 rounded-xl bg-[#F8F3EA] border border-[#E5DED2] font-semibold text-[#0B0B0B]">
            Bridal & Bridesmaids' Bouquets
          </div>
          <div className="p-3.5 rounded-xl bg-[#F8F3EA] border border-[#E5DED2] font-semibold text-[#0B0B0B]">
            Wedding Car Flowers
          </div>
          <div className="p-3.5 rounded-xl bg-[#F8F3EA] border border-[#E5DED2] font-semibold text-[#0B0B0B]">
            Bridal Room Décor
          </div>
          <div className="p-3.5 rounded-xl bg-[#F8F3EA] border border-[#E5DED2] font-semibold text-[#0B0B0B]">
            Mehndi Flower Jewellery
          </div>
          <div className="p-3.5 rounded-xl bg-[#F8F3EA] border border-[#E5DED2] font-semibold text-[#0B0B0B]">
            Guest Gift Bouquets
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between text-xs text-[#2A2A2A]">
          <span>Showing Barat, Walima and Bridal arrangements</span>
          <span className="text-[#8B1E2D] font-semibold">Fresh floral styling across Lahore</span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {weddingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Category FAQ */}
      <section className="bg-white p-6 sm:p-8 rounded-2xl border border-[rgba(198,161,91,0.25)] shadow-sm space-y-4">
        <h2 className="font-playfair text-2xl font-bold text-[#0B0B0B]">{GUIDE_TITLE}</h2>
        <div className="space-y-4 text-sm text-[#2A2A2A] leading-relaxed">
          {GUIDE.map(([heading, body], i) => (
            <div key={i} className="space-y-1">
              <h3 className="font-semibold text-[#0B0B0B]">{heading}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white p-8 sm:p-10 rounded-2xl border border-[rgba(198,161,91,0.25)] shadow-sm space-y-6">
        <div className="flex items-center gap-2 text-[#0B0B0B]">
          <HelpCircle className="w-5 h-5 text-[#8B1E2D]" />
          <h2 className="font-playfair text-2xl font-bold">Frequently Asked Questions</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-[#2A2A2A] leading-relaxed">
          <div className="space-y-1.5 p-4 rounded-xl bg-[#F8F3EA] border border-[#E5DED2]">
            <h3 className="font-semibold text-[#0B0B0B] text-sm">How early should I book?</h3>
            <p>In wedding season, as early as you can to guarantee availability and specific floral themes.</p>
          </div>
        </div>
      </section>
      <BreadcrumbJsonLd items={[{ name: "Barat & Walima Flowers", path: "/occasions/barat-and-walima" }]} />
      <RelatedPages
        links={[
          { href: "/wedding-decor", label: "Wedding decoration" },
          { href: "/garlands-lahore", label: "Garlands and haar" },
          { href: "/gajray-lahore", label: "Gajray" },
          { href: "/blog/nikkah-flowers-guide-lahore", label: "Nikkah flowers guide" },
          { href: "/wedding-car-decoration-lahore", label: "Wedding car decoration" },
          { href: "/bridal-room-decoration-lahore", label: "Bridal room decoration" },
        ]}
      />
    </main>
  );
}
