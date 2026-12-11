import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Clock, Camera, MessageCircle, Wallet, AlertCircle, HelpCircle } from "lucide-react";
import { SITE_URL, areaFloristSchema } from "@/lib/business";
import { withSeo } from "@/lib/seo";

const PAGE_URL = `${SITE_URL}/delivery-areas/shalimar`;

export const metadata: Metadata = withSeo("/delivery-areas/shalimar", {
  title: { absolute: "Flower Delivery in Shalimar and Baghbanpura Lahore" },
  description: "Same-day flower delivery to Shalimar, Baghbanpura and Mughalpura Lahore, along GT Road and Shalimar Link Road. Fresh bouquets, photo on WhatsApp.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    url: PAGE_URL,
    images: [{ url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630, alt: "Flower Delivery in Shalimar and Baghbanpura Lahore" }],
  },
});

const FAQS = [
  { q: "Do you deliver to UET on GT Road?", a: "Yes. Give the department or hostel name and the receiver's phone number. The receiver may need to collect the bouquet at the gate." },
  { q: "Can I send get-well flowers to Shalimar Hospital?", a: "Yes. Send the patient's full name, ward and room or bed number, and a phone number for someone with the patient." },
  { q: "How long does flower delivery to Shalimar and Baghbanpura take, and what is the fee?", a: "Delivery to Shalimar and Baghbanpura arrives within 90 minutes after we confirm your order, and the fee is a flat Rs. 800, the same as every listed Lahore area." },
  { q: "WhatsApp par Shalimar and Baghbanpura ke liye order kaise karun?", a: "0310-4225974 par likhein, masalan 'Shalimar and Baghbanpura me birthday ke liye red roses ka bouquet, shaam 6 baje tak.' Hum WhatsApp par bouquet ki photo bhej kar confirm karenge, phir rider rawana hoga." },
  { q: "How much does a flower bouquet cost?", a: "Hand-tied bouquets are Rs. 1,239 to 1,900, medium rose bouquets Rs. 2,600 to 3,800 and the large signature rose arrangement Rs. 7,499. We confirm the total on WhatsApp before you pay." },
  { q: "How do I pay?", a: "Bank transfer, JazzCash, EasyPaisa and international debit or credit cards. Cash on Delivery is not available." },
  { q: "Can I get midnight flower delivery in Shalimar and Baghbanpura?", a: "Yes. The midnight slot is 11:30 PM to 12:15 AM. Book it on WhatsApp by 8 PM and we send you a photo of the bouquet before it leaves." },
];

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Delivery Areas", item: `${SITE_URL}/delivery-areas` },
    { "@type": "ListItem", position: 3, name: "Shalimar and Baghbanpura Lahore", item: PAGE_URL },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const areaFlorist = areaFloristSchema("Shalimar and Baghbanpura", PAGE_URL);

const card = "bg-white p-6 sm:p-8 rounded-2xl border border-[rgba(198,161,91,0.25)] space-y-3 shadow-sm";

export default function ShalimarDeliveryPage() {
  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-12 bg-[#F8F3EA] text-[#2A2A2A]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(areaFlorist) }} />

      <nav aria-label="Breadcrumb" className="text-xs text-[#777777] flex items-center gap-2">
        <Link href="/" className="hover:text-[#0B0B0B] transition-colors">Home</Link>
        <span>/</span>
        <Link href="/delivery-areas" className="hover:text-[#0B0B0B] transition-colors">Delivery Areas</Link>
        <span>/</span>
        <span className="text-[#8B1E2D] font-semibold">Shalimar and Baghbanpura Lahore</span>
      </nav>

      <section className="space-y-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8B1E2D]/20 text-[#C6A15B] border border-[#8B1E2D] text-xs font-bold uppercase tracking-wider">
          <MapPin className="w-3.5 h-3.5 text-[#C6A15B]" />
          GT Road • Shalimar Link Road
        </span>
        <h1 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B0B0B] leading-tight">Flower Delivery in Shalimar and Baghbanpura Lahore</h1>
        <p className="text-[#2A2A2A] text-xs sm:text-sm leading-relaxed max-w-3xl">
          <strong>Yes, Lahore Bouquet delivers fresh flowers across Shalimar and Baghbanpura, the same day, within 90 minutes.</strong> Delivery is a flat Rs. 800 and the 90 minutes start when we confirm your order. We cover the homes of Shalimar Town, Baghbanpura and Mughalpura, the area along GT Road near UET, and Shalimar Link Road. Our florist sends you a photo on WhatsApp before the bouquet leaves. Order on the website or WhatsApp 0310-4225974 between 9 AM and 1 AM.
        </p>
        <div className="flex flex-wrap gap-4 pt-2 text-xs text-[#2A2A2A]">
          <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-[#8B1E2D]" /> 90 minutes • Rs. 800 delivery</span>
          <span className="flex items-center gap-1.5"><Camera className="w-4 h-4 text-[#C6A15B]" /> Photo on WhatsApp before it leaves</span>
          <a
            href="https://wa.me/923104225974?text=Hello%20Lahore%20Bouquet%21%20I%20would%20like%20to%20order%20flowers%20to%20Shalimar%20and%20Baghbanpura%20Lahore."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-[#8B1E2D] font-semibold hover:text-[#C6A15B]"
          >
            <MessageCircle className="w-4 h-4 text-[#25D366]" /> Order to Shalimar and Baghbanpura on WhatsApp
          </a>
        </div>
      </section>

      <section aria-label="Shop by category" className="rounded-2xl border border-[rgba(198,161,91,0.25)] bg-white p-4 sm:p-5 shadow-sm">
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="font-semibold text-[#0B0B0B] self-center mr-1">Shop by category:</span>
          <Link href="/roses" className="px-3 py-1.5 rounded-full bg-[#F8F3EA] border border-[#E5DED2] text-[#8B1E2D] font-semibold">Roses</Link>
          <Link href="/bouquets" className="px-3 py-1.5 rounded-full bg-[#F8F3EA] border border-[#E5DED2] text-[#8B1E2D] font-semibold">Bouquets</Link>
          <Link href="/occasions/get-well-and-sorry" className="px-3 py-1.5 rounded-full bg-[#F8F3EA] border border-[#E5DED2] text-[#8B1E2D] font-semibold">Get Well</Link>
          <Link href="/gifts-and-cakes" className="px-3 py-1.5 rounded-full bg-[#F8F3EA] border border-[#E5DED2] text-[#8B1E2D] font-semibold">Flowers &amp; Cakes</Link>
          <Link href="/midnight-flower-delivery-lahore" className="px-3 py-1.5 rounded-full bg-[#F8F3EA] border border-[#E5DED2] text-[#8B1E2D] font-semibold">Midnight Delivery</Link>
        </div>
      </section>

      <section className={card}>
        <div className="flex items-center gap-2 text-[#0B0B0B]">
          <Wallet className="w-5 h-5 text-[#8B1E2D]" />
          <h2 className="font-playfair text-xl font-bold">Delivery time and fee in Shalimar and Baghbanpura</h2>
        </div>
        <ul className="space-y-2 text-xs text-[#2A2A2A] list-disc list-inside leading-relaxed">
          <li><strong>Delivery fee: Rs. 800</strong> across Shalimar and Baghbanpura, the same flat fee as every listed Lahore area.</li>
          <li><strong>Delivery time: within 90 minutes</strong>, 7 days a week, 9 AM to 1 AM.</li>
          <li><strong>Midnight slot:</strong> 11:30 PM to 12:15 AM. Book on WhatsApp by 8 PM.</li>
          <li><strong>Payment:</strong> bank transfer, JazzCash, EasyPaisa or an international card. No Cash on Delivery.</li>
          <li><strong>Bouquets start at Rs. 1,239.</strong> See the full <Link href="/prices" className="text-[#8B1E2D] underline">price list</Link>.</li>
        </ul>
      </section>

      <section className={card}>
        <h2 className="font-playfair text-xl font-bold text-[#0B0B0B]">Delivering in Shalimar and Baghbanpura</h2>
        <p className="text-xs text-[#2A2A2A] leading-relaxed">This part of Lahore runs along GT Road on the eastern side of the city, around the Shalimar Gardens. It is busy and densely built, with old neighbourhoods like Baghbanpura and Mughalpura and newer homes off Shalimar Link Road. UET is on GT Road here, so we also deliver to students and staff, and Shalimar Hospital is nearby for get-well flowers.</p>
      </section>

      <section className={card}>
        <div className="flex items-center gap-2 text-[#0B0B0B]">
          <AlertCircle className="w-5 h-5 text-[#8B1E2D]" />
          <h2 className="font-playfair text-xl font-bold">Getting the Shalimar and Baghbanpura address right</h2>
        </div>
        <ul className="space-y-2 text-xs text-[#2A2A2A] list-disc list-inside leading-relaxed">
          <li><strong>Homes in Baghbanpura and Mughalpura:</strong> house number, street and the nearest mosque or bazaar.</li>
          <li><strong>Shalimar Link Road:</strong> the nearest stop, school or plaza.</li>
          <li><strong>UET on GT Road:</strong> department or hostel and the receiver&apos;s phone number. The receiver may need to come to the gate.</li>
          <li><strong>Shalimar Hospital:</strong> patient&apos;s full name, ward and room or bed number.</li>
        </ul>
        <p className="text-xs text-[#2A2A2A] leading-relaxed">
          Close by, we also deliver to <Link href="/delivery-areas/cantt" className="text-[#8B1E2D] underline">Cantt</Link>, <Link href="/delivery-areas/mall-road" className="text-[#8B1E2D] underline">Mall Road and Upper Mall</Link>, <Link href="/delivery-areas/shadman" className="text-[#8B1E2D] underline">Shadman</Link> and <Link href="/delivery-areas/gulberg" className="text-[#8B1E2D] underline">Gulberg</Link>.
        </p>
      </section>

      <section className={card.replace("space-y-3", "space-y-4")}>
        <div className="flex items-center gap-2 text-[#0B0B0B]">
          <HelpCircle className="w-5 h-5 text-[#8B1E2D]" />
          <h2 className="font-playfair text-xl font-bold">Shalimar and Baghbanpura delivery questions</h2>
        </div>
        <div className="divide-y divide-[rgba(198,161,91,0.25)]">
          {FAQS.map((f) => (
            <div key={f.q} className="py-3 space-y-1">
              <h3 className="text-xs sm:text-sm font-bold text-[#0B0B0B]">{f.q}</h3>
              <p className="text-xs text-[#2A2A2A] leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="text-center">
        <Link href="/delivery-areas" className="text-sm text-[#8B1E2D] underline font-semibold">See all Lahore delivery areas</Link>
      </div>
    </main>
  );
}
