import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Clock, Camera, MessageCircle, Wallet, AlertCircle, HelpCircle } from "lucide-react";
import { SITE_URL, areaFloristSchema } from "@/lib/business";
import { withSeo } from "@/lib/seo";

const PAGE_URL = `${SITE_URL}/delivery-areas/mall-road`;

export const metadata: Metadata = withSeo("/delivery-areas/mall-road", {
  title: { absolute: "Flower Delivery on Mall Road and Upper Mall Lahore" },
  description: "Same-day flower delivery on Mall Road and Upper Mall Lahore: hotels, offices, Ganga Ram and Mayo Hospital. Fresh bouquets, photo on WhatsApp first.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    url: PAGE_URL,
    images: [{ url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630, alt: "Flower Delivery in Mall Road and Upper Mall Lahore" }],
  },
});

const FAQS = [
  { q: "Can I send flowers to a hotel guest on Mall Road?", a: "Yes. Give the guest's full name as booked and the room number if you know it. If the guest is out, the front desk keeps the bouquet." },
  { q: "Do you deliver get-well flowers to Ganga Ram or Mayo Hospital?", a: "Yes. Send the patient's full name, ward and bed or room number, and a phone number for someone with the patient. Some wards do not allow flowers inside, and then we hand them to the family." },
  { q: "How long does flower delivery to Mall Road and Upper Mall take, and what is the fee?", a: "Delivery to Mall Road and Upper Mall arrives within 90 minutes after we confirm your order, and the fee is a flat Rs. 800, the same as every listed Lahore area." },
  { q: "WhatsApp par Mall Road ya Upper Mall ke liye order kaise karun?", a: "0310-4225974 par likhein, masalan 'Upper Mall me birthday ke liye red roses ka bouquet, shaam 6 baje tak.' Hum WhatsApp par bouquet ki photo bhej kar confirm karenge, phir rider rawana hoga." },
  { q: "How much does a flower bouquet cost?", a: "Hand-tied bouquets are Rs. 1,239 to 1,900, medium rose bouquets Rs. 2,600 to 3,800 and the large signature rose arrangement Rs. 7,499. We confirm the total on WhatsApp before you pay." },
  { q: "How do I pay?", a: "Bank transfer, JazzCash, EasyPaisa and international debit or credit cards. Cash on Delivery is not available." },
  { q: "Can I get midnight flower delivery on Mall Road and Upper Mall?", a: "Yes. The midnight slot is 11:30 PM to 12:15 AM. Book it on WhatsApp by 8 PM and we send you a photo of the bouquet before it leaves." },
];

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Delivery Areas", item: `${SITE_URL}/delivery-areas` },
    { "@type": "ListItem", position: 3, name: "Mall Road and Upper Mall Lahore", item: PAGE_URL },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const areaFlorist = areaFloristSchema("Mall Road and Upper Mall", PAGE_URL);

const card = "bg-white p-6 sm:p-8 rounded-2xl border border-[rgba(198,161,91,0.25)] space-y-3 shadow-sm";

export default function MallRoadDeliveryPage() {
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
        <span className="text-[#8B1E2D] font-semibold">Mall Road and Upper Mall Lahore</span>
      </nav>

      <section className="space-y-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8B1E2D]/20 text-[#C6A15B] border border-[#8B1E2D] text-xs font-bold uppercase tracking-wider">
          <MapPin className="w-3.5 h-3.5 text-[#C6A15B]" />
          Mall Road • Upper Mall • Ganga Ram
        </span>
        <h1 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B0B0B] leading-tight">Flower Delivery on Mall Road and Upper Mall, Lahore</h1>
        <p className="text-[#2A2A2A] text-xs sm:text-sm leading-relaxed max-w-3xl">
          <strong>Yes, Lahore Bouquet delivers fresh flowers along Mall Road and Upper Mall, the same day, within 90 minutes.</strong> Delivery is a flat Rs. 800 and the 90 minutes start when we confirm your order. We cover the hotels and offices along Mall Road, the homes and clubs of Upper Mall, and patients at Ganga Ram Hospital and Mayo Hospital. Our florist sends you a photo on WhatsApp before the bouquet leaves. Order on the website or WhatsApp 0310-4225974 between 9 AM and 1 AM.
        </p>
        <div className="flex flex-wrap gap-4 pt-2 text-xs text-[#2A2A2A]">
          <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-[#8B1E2D]" /> 90 minutes • Rs. 800 delivery</span>
          <span className="flex items-center gap-1.5"><Camera className="w-4 h-4 text-[#C6A15B]" /> Photo on WhatsApp before it leaves</span>
          <a
            href="https://wa.me/923104225974?text=Hello%20Lahore%20Bouquet%21%20I%20would%20like%20to%20order%20flowers%20to%20Mall%20Road%20and%20Upper%20Mall%20Lahore."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-[#8B1E2D] font-semibold hover:text-[#C6A15B]"
          >
            <MessageCircle className="w-4 h-4 text-[#25D366]" /> Order to Mall Road and Upper Mall on WhatsApp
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
          <h2 className="font-playfair text-xl font-bold">Delivery time and fee on Mall Road and Upper Mall</h2>
        </div>
        <ul className="space-y-2 text-xs text-[#2A2A2A] list-disc list-inside leading-relaxed">
          <li><strong>Delivery fee: Rs. 800</strong> along Mall Road and Upper Mall, the same flat fee as every listed Lahore area.</li>
          <li><strong>Delivery time: within 90 minutes</strong>, 7 days a week, 9 AM to 1 AM.</li>
          <li><strong>Midnight slot:</strong> 11:30 PM to 12:15 AM. Book on WhatsApp by 8 PM.</li>
          <li><strong>Payment:</strong> bank transfer, JazzCash, EasyPaisa or an international card. No Cash on Delivery.</li>
          <li><strong>Bouquets start at Rs. 1,239.</strong> See the full <Link href="/prices" className="text-[#8B1E2D] underline">price list</Link>.</li>
        </ul>
      </section>

      <section className={card}>
        <h2 className="font-playfair text-xl font-bold text-[#0B0B0B]">Delivering on Mall Road and Upper Mall</h2>
        <p className="text-xs text-[#2A2A2A] leading-relaxed">Mall Road is Lahore&apos;s old main avenue, with hotels, banks, courts and government offices along it, and Upper Mall continues past Lawrence Gardens (Bagh-e-Jinnah) towards the canal. Most orders here go to hotel guests, office staff and hospital patients, so the details that matter are the guest&apos;s room, the office floor or the patient&apos;s ward.</p>
      </section>

      <section className={card}>
        <div className="flex items-center gap-2 text-[#0B0B0B]">
          <AlertCircle className="w-5 h-5 text-[#8B1E2D]" />
          <h2 className="font-playfair text-xl font-bold">Getting the Mall Road and Upper Mall address right</h2>
        </div>
        <ul className="space-y-2 text-xs text-[#2A2A2A] list-disc list-inside leading-relaxed">
          <li><strong>Hotels on Mall Road:</strong> guest&apos;s full name as booked and the room number if you know it. The front desk takes the bouquet if the guest is out.</li>
          <li><strong>Offices and banks:</strong> building, floor, company and a reception number. Government offices close early, so order before 2 PM.</li>
          <li><strong>Ganga Ram and Mayo Hospital:</strong> patient&apos;s full name, ward and bed or room number, and a phone number for someone at the bedside.</li>
          <li><strong>Homes on Upper Mall:</strong> house number, the road and the nearest landmark.</li>
        </ul>
        <p className="text-xs text-[#2A2A2A] leading-relaxed">
          Close by, we also deliver to <Link href="/delivery-areas/shadman" className="text-[#8B1E2D] underline">Shadman</Link>, <Link href="/delivery-areas/gulberg" className="text-[#8B1E2D] underline">Gulberg</Link>, <Link href="/delivery-areas/cantt" className="text-[#8B1E2D] underline">Cantt</Link> and <Link href="/delivery-areas/garden-town" className="text-[#8B1E2D] underline">Garden Town</Link>.
        </p>
      </section>

      <section className={card.replace("space-y-3", "space-y-4")}>
        <div className="flex items-center gap-2 text-[#0B0B0B]">
          <HelpCircle className="w-5 h-5 text-[#8B1E2D]" />
          <h2 className="font-playfair text-xl font-bold">Mall Road and Upper Mall delivery questions</h2>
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
