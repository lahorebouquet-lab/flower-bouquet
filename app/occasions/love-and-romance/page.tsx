import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getSanityProducts } from "@/sanity/lib/fetch";
import ProductCard from "../../components/ProductCard";
import { Heart, Truck, Camera, MessageCircle, HelpCircle } from "lucide-react";
import { SITE_URL } from "@/lib/business";
import { withSeo } from "@/lib/seo";
import { RelatedPages, BreadcrumbJsonLd } from "../../components/PageFaq";

export const metadata: Metadata = withSeo("/occasions/love-and-romance", {
  title: {
    absolute: "Romantic Flowers in Lahore | Love Bouquets & Proposals",
  },
  description: "Romantic bouquets in Lahore for proposals, dates and surprises. Red roses, single-rose bouquets and 50-rose designs. Same-day delivery.",
  alternates: {
    canonical: `${SITE_URL}/occasions/love-and-romance`,
  },
  openGraph: {
    title: "Romantic Flowers in Lahore | Love Bouquets & Proposals",
    description: "Romantic bouquets in Lahore for proposals, dates and surprises. Red roses, single-rose bouquets and 50-rose designs. Same-day delivery.",
    url: `${SITE_URL}/occasions/love-and-romance`,
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Romantic Flowers in Lahore | Love Bouquets & Proposals",
      },
    ],
  }
});

const GUIDE_TITLE = "Romantic Flowers in Lahore: What to Send and When";
const GUIDE: [string, string][] = [
  ["Red roses and beyond", "Red roses remain the classic choice for love. A single rose bouquet from around Rs. 1,499 is a quiet gesture, while 12 to 50 roses make a bigger statement. If your partner prefers something softer, ask about white or pink roses and mixed bouquets."],
  ["Surprise at the right moment", "Message us on WhatsApp before 8 PM to reserve a midnight slot, or order before 4 PM Pakistan time for same-day delivery within 90 minutes. Put the recipient's phone number in the order so the rider can coordinate the surprise."],
  ["Add something personal", "A handwritten-style card message, chocolates or a cake turn flowers into a full gift. A photo of the arrangement is sent on WhatsApp before dispatch."],
  ["Payment", "We accept bank transfer, JazzCash, EasyPaisa and international cards. Cash on Delivery is not available."],
];

export default async function LoveAndRomancePage() {
  const allProducts = await getSanityProducts();
  const romanticProducts = allProducts.filter(p => 
    p.occasion && (p.occasion.includes("Romance") || p.category === "Roses")
  );

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Can you deliver a proposal bouquet on time?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Tell us the exact time and place. For special timings, order the day before."
        }
      },
      {
        "@type": "Question",
        name: "Can the delivery be anonymous?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, tell us if you want the sender's name left off the card."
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
        <span className="text-[#8B1E2D] font-semibold">Love & Romance</span>
      </nav>

      {/* Hero Category Banner (Section 5 Standard) */}
      <section className="bg-[#0B0B0B] p-8 sm:p-12 rounded-2xl border border-[rgba(198,161,91,0.25)] shadow-xl relative overflow-hidden">
        <div className="max-w-3xl relative z-10 space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8B1E2D]/20 text-[#C6A15B] border border-[#8B1E2D] text-xs font-bold uppercase tracking-wider">
            <Heart className="w-3.5 h-3.5 fill-[#C6A15B] text-[#C6A15B]" />
            Proposals & Romance
          </span>

          <h1 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Romantic Flowers in Lahore
          </h1>

          <p className="text-[#F8F3EA]/85 text-xs sm:text-sm leading-relaxed font-light">
          <strong>For romantic flowers in Lahore, red roses say it best. We deliver within 90 minutes, or at midnight between 11:30 PM and 12:15 AM.</strong> 
            Whether it's a first "I like you" or a proposal, we help you get the tone right. A single rose is sweet and low pressure. A 50-rose bouquet is a bold move. We'll help you pick.
          </p>

          <div className="flex flex-wrap gap-4 pt-2 text-xs text-white/80">
            <span className="flex items-center gap-1.5"><Truck className="w-4 h-4 text-[#C6A15B]" /> Delivery within 90 minutes</span>
            <span className="flex items-center gap-1.5"><Camera className="w-4 h-4 text-[#C6A15B]" /> Photo on WhatsApp before it leaves</span>
            <a 
              href="https://wa.me/923104225974?text=Hello%20Lahore%20Bouquet!%20I%20would%20like%20to%20order%20romantic%20flowers."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[#C6A15B] font-semibold hover:underline"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" /> Order on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between text-xs text-[#2A2A2A]">
          <span>Showing {romanticProducts.length} romantic bouquets and single-stem roses</span>
          <span className="text-[#8B1E2D] font-semibold">Same-day express delivery active in Lahore</span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {romanticProducts.map((product) => (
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
            <h3 className="font-semibold text-[#0B0B0B] text-sm">Can you deliver a proposal bouquet on time?</h3>
            <p>Yes. Tell us the exact time and place. For special timings, order the day before.</p>
          </div>
          <div className="space-y-1.5 p-4 rounded-xl bg-[#F8F3EA] border border-[#E5DED2]">
            <h3 className="font-semibold text-[#0B0B0B] text-sm">Can the delivery be anonymous?</h3>
            <p>Yes, tell us if you want the sender's name left off the card.</p>
          </div>
        </div>
      </section>
      <BreadcrumbJsonLd items={[{ name: "Romantic Flowers", path: "/occasions/love-and-romance" }]} />
      <RelatedPages
        links={[
          { href: "/roses/red-roses", label: "Red rose bouquets" },
          { href: "/flowers-for-wife-in-lahore", label: "Flowers for wife" },
          { href: "/midnight-flower-delivery-lahore", label: "Midnight delivery" },
          { href: "/valentine-day-flowers-lahore", label: "Valentine's Day flowers" },
          { href: "/chocolate-bouquets-lahore", label: "Chocolate bouquets" },
          { href: "/teddy-bears-lahore", label: "Teddy bears" },
        ]}
      />
    </main>
  );
}
