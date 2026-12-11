import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getSanityProducts } from "@/sanity/lib/fetch";
import ProductCard from "../../components/ProductCard";
import { Heart, Truck, Camera, MessageCircle, HelpCircle } from "lucide-react";
import { SITE_URL } from "@/lib/business";
import { withSeo } from "@/lib/seo";
import { RelatedPages, BreadcrumbJsonLd } from "../../components/PageFaq";

export const metadata: Metadata = withSeo("/occasions/anniversary", {
  title: {
    absolute: "Anniversary Flowers in Lahore | Roses & Surprise Setups",
  },
  description: "Anniversary flower delivery in Lahore. Red roses, 50-rose bouquets, cake combos and midnight surprises. Photo on WhatsApp before delivery.",
  alternates: {
    canonical: `${SITE_URL}/occasions/anniversary`,
  },
  openGraph: {
    title: "Anniversary Flowers in Lahore | Roses & Surprise Setups",
    description: "Anniversary flower delivery in Lahore. Red roses, 50-rose bouquets, cake combos and midnight surprises. Photo on WhatsApp before delivery.",
    url: `${SITE_URL}/occasions/anniversary`,
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Anniversary Flowers in Lahore | Roses & Surprise Setups",
      },
    ],
  }
});

const GUIDE_TITLE = "Choosing Anniversary Flowers in Lahore";
const GUIDE: [string, string][] = [
  ["Match the flowers to the milestone", "For an early anniversary, a hand-tied red rose bouquet from around Rs. 1,499 says it simply. For a bigger year, a large arrangement (our signature bouquets go up to Rs. 7,499) or a 50-rose bouquet makes more of a statement. Many couples send one rose for every year they have been together."],
  ["Plan the surprise timing", "Orders placed before 4 PM Pakistan time are delivered the same day, within 90 minutes. For a midnight surprise, message us on WhatsApp before 8 PM to reserve the slot and we will confirm the time with you."],
  ["Add a cake and a message", "Roses pair well with a cake from our gifts range. Send the card message with your order and we will include it with the bouquet. A photo of the finished arrangement is sent on WhatsApp before dispatch so you can approve it."],
  ["Delivery and payment", "We deliver across listed Lahore areas from 9 AM to 1 AM. We accept bank transfer, JazzCash, EasyPaisa and international cards. Cash on Delivery is not available."],
];

export default async function AnniversaryOccasionPage() {
  const allProducts = await getSanityProducts();
  const anniversaryProducts = allProducts.filter(p => 
    p.occasion && (p.occasion.includes("Anniversary") || p.occasion.includes("Romance"))
  );

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How many roses for an anniversary?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "There is no rule. Many people send the number of years, 12 for love, or 50 for a big milestone."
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
        <span className="text-[#8B1E2D] font-semibold">Anniversary</span>
      </nav>

      {/* Hero Category Banner (Section 5 Standard) */}
      <section className="bg-[#0B0B0B] p-8 sm:p-12 rounded-2xl border border-[rgba(198,161,91,0.25)] shadow-xl relative overflow-hidden">
        <div className="max-w-3xl relative z-10 space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8B1E2D]/20 text-[#C6A15B] border border-[#8B1E2D] text-xs font-bold uppercase tracking-wider">
            <Heart className="w-3.5 h-3.5 fill-[#C6A15B] text-[#C6A15B]" />
            Wedding & Milestone Anniversaries
          </span>

          <h1 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Anniversary Flowers in Lahore
          </h1>

          <p className="text-[#F8F3EA]/85 text-xs sm:text-sm leading-relaxed font-light">
          <strong>For an anniversary in Lahore, red roses are the classic choice. We deliver within 90 minutes, or at midnight between 11:30 PM and 12:15 AM.</strong> 
            Remembering the date is half of it. The other half is making it feel like a moment. Send red roses to the office at lunch, arrange a midnight delivery when the date changes, or surprise your spouse with rose petals and a cake at home.
          </p>

          <div className="flex flex-wrap gap-4 pt-2 text-xs text-white/80">
            <span className="flex items-center gap-1.5"><Truck className="w-4 h-4 text-[#C6A15B]" /> Delivery within 90 minutes</span>
            <span className="flex items-center gap-1.5"><Camera className="w-4 h-4 text-[#C6A15B]" /> Photo on WhatsApp before it leaves</span>
            <a 
              href="https://wa.me/923104225974?text=Hello%20Lahore%20Bouquet!%20I%20would%20like%20to%20order%20anniversary%20flowers."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[#C6A15B] font-semibold hover:underline"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" /> Book Midnight Slot on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Ideas by budget */}
      <section className="bg-white p-6 sm:p-8 rounded-2xl border border-[rgba(198,161,91,0.25)] shadow-sm space-y-4">
        <h2 className="font-playfair text-xl font-bold text-[#0B0B0B]">Ideas by budget</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-[#2A2A2A]">
          <div className="p-4 rounded-xl bg-[#F8F3EA] border border-[#E5DED2] space-y-1">
            <h3 className="font-bold text-[#0B0B0B] text-sm text-[#8B1E2D]">Under Rs. 2,000</h3>
            <p>A dozen red roses with a handwritten card.</p>
          </div>
          <div className="p-4 rounded-xl bg-[#F8F3EA] border border-[#E5DED2] space-y-1">
            <h3 className="font-bold text-[#0B0B0B] text-sm text-[#8B1E2D]">Around Rs. 3,000 to Rs. 4,000</h3>
            <p>24 roses, or a Ferrero Rocher bouquet.</p>
          </div>
          <div className="p-4 rounded-xl bg-[#F8F3EA] border border-[#E5DED2] space-y-1">
            <h3 className="font-bold text-[#0B0B0B] text-sm text-[#8B1E2D]">Above Rs. 6,000</h3>
            <p>50 roses, or a cake and flower box with fairy lights.</p>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between text-xs text-[#2A2A2A]">
          <span>Showing {anniversaryProducts.length} romantic anniversary bouquets & setups</span>
          <span className="text-[#8B1E2D] font-semibold">11:30 PM midnight surprise delivery available</span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {anniversaryProducts.map((product) => (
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
            <h3 className="font-semibold text-[#0B0B0B] text-sm">How many roses for an anniversary?</h3>
            <p>There is no rule. Many people send the number of years, 12 for love, or 50 for a big milestone.</p>
          </div>
        </div>
      </section>
      <BreadcrumbJsonLd items={[{ name: "Anniversary Flowers", path: "/occasions/anniversary" }]} />
      <RelatedPages
        links={[
          { href: "/roses/red-roses", label: "Red rose bouquets" },
          { href: "/midnight-flower-delivery-lahore", label: "Midnight delivery" },
          { href: "/blog/anniversary-flowers-lahore-2026", label: "Anniversary flower guide" },
          { href: "/flowers-for-wife-in-lahore", label: "Flowers for wife" },
          { href: "/flowers-for-husband-in-lahore", label: "Flowers for husband" },
          { href: "/gifts-and-cakes", label: "Flowers with cake" },
        ]}
      />
    </main>
  );
}
