import Link from "next/link";
import type { Metadata } from "next";
import Script from "next/script";

const BRAND_RED = "#FF3B3B";
const BRAND_RED_LIGHT = "#FF6A6A";

const SITE_URL = "https://www.vegasdrones.com";
const PAGE_PATH = "/corporate-events";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;
const FILMING_ANSWER = "Plan camera positions, formation-reveal cues, and delivery formats before show night. Coordinate with the venue and show operator, capture both the full sky composition and audience reaction from agreed positions, and prepare vertical and horizontal edits for the channels you intend to use.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Las Vegas Corporate Event Drone Shows | Vegas Drones",
  description:
    "Book a corporate event drone light show in Las Vegas. Logos, messaging, product reveals, and cinematic finales — fully custom, venue-safe, and FAA-compliant production.",
  keywords: [
    "Las Vegas corporate drone show",
    "corporate event drone light show",
    "brand activation drone show Las Vegas",
    "product launch drone show",
    "conference entertainment Las Vegas",
    "trade show after party drone show",
    "Vegas Drones corporate events",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "Las Vegas Corporate Event Drone Shows | Vegas Drones",
    description:
      "High-impact drone light shows for corporate events in Las Vegas — logos, messaging, and brand activations with 100–1000+ drones.",
    url: PAGE_URL,
    siteName: "Vegas Drones",
    images: [
      {
        url: `${SITE_URL}/alienhead1.png`,
        width: 1200,
        height: 630,
        alt: "Vegas Drones corporate event drone light show",
      },
    ],
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function CorporateEventsPage() {
  // ✅ Breadcrumb schema (separate from FAQ)
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${PAGE_URL}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${SITE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Events",
        item: `${SITE_URL}/events`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Corporate Events",
        item: PAGE_URL,
      },
    ],
  };

  // ✅ Optional FAQ schema
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${PAGE_URL}#faq`,
    mainEntity: [
      {
        "@type": "Question",
        name: "How do you film a corporate drone show for social media?",
        acceptedAnswer: { "@type": "Answer", text: FILMING_ANSWER },
      },
      {
        "@type": "Question",
        name: "Can you display our logo or messaging during a corporate event?",
        acceptedAnswer: {
          "@type": "Answer",
          text:
            "Yes. We create custom formations and animations including logos, icons, sponsor marks, short messaging, dates, and multi-scene sequences tailored to your event.",
        },
      },
      {
        "@type": "Question",
        name: "Do you handle planning, venue coordination, and FAA compliance?",
        acceptedAnswer: {
          "@type": "Answer",
          text:
            "Yes. We handle planning, safety protocols, airspace coordination, and venue logistics as part of production so your show runs smoothly and safely.",
        },
      },
    ],
  };

  return (
    <main className="min-h-screen bg-black text-white pt-32 pb-16 px-6 font-poppins">
      {/* ✅ Breadcrumb Schema */}
      <Script
        id="ld-breadcrumbs-corporate-events"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* ✅ FAQ Schema */}
      <Script
        id="ld-faq-corporate-events"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-5xl mx-auto text-center">
        {/* PAGE TITLE */}
        <h1 className="text-4xl sm:text-5xl font-bold mb-6 font-orbitron">
          <span className="text-white">CORPORATE </span>
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage: `linear-gradient(to right, ${BRAND_RED}, white, ${BRAND_RED})`,
            }}
          >
            DRONE SHOWS
          </span>
        </h1>

        <p className="text-lg text-gray-300 leading-relaxed mb-12 max-w-3xl mx-auto">
          Turn your event into a headline moment. We produce premium drone light
          shows for corporate events, conferences, and brand activations in Las Vegas —
          featuring logos, messaging, product reveals, and cinematic finales with{" "}
          <strong>100–1000+ drones</strong>.
        </p>

        {/* HERO IMAGE (NO FIREWORKS VIDEO) */}
        <div className="w-full flex justify-center mb-14">
          <img
            src="/lions.png"
            alt="Corporate drone light show in Las Vegas"
            className="w-full max-w-3xl rounded-2xl shadow-2xl"
            loading="lazy"
          />
        </div>

        {/* SECTION 1 */}
        <section className="mb-12 text-left max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-[#FF3B3B] mb-3 font-orbitron text-center">
            Built for Brand Moments
          </h2>
          <p className="text-gray-300 leading-relaxed">
            Drone shows create a “stop-and-film” experience that’s impossible to ignore.
            We design sky-ready logos, readable short messaging, and cinematic pacing so
            the hero moment hits on camera — perfect for marketing, sponsors, and PR.
          </p>
        </section>

        {/* SECTION 2 */}
        <section className="mb-12 text-left max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-[#FF3B3B] mb-3 font-orbitron text-center">
            Perfect For
          </h2>
          <ul className="list-disc list-inside space-y-3 text-gray-300">
            <li>Corporate events, conferences, and leadership retreats</li>
            <li>Trade show after-parties and client entertainment</li>
            <li>Brand activations and sponsor moments</li>
            <li>Product launches and big reveals</li>
            <li>Grand openings and venue promotions</li>
            <li>Sports and stadium-adjacent fan events</li>
          </ul>
        </section>

        {/* SECTION 3 */}
        <section className="mb-12 text-left max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-[#FF3B3B] mb-3 font-orbitron text-center">
            What We Can Put in the Sky
          </h2>
          <ul className="list-disc list-inside space-y-3 text-gray-300">
            <li>Company logos, icons, and sponsor marks</li>
            <li>Readable text (short phrases, dates, hashtags)</li>
            <li>Multi-scene storytelling sequences</li>
            <li>Product silhouettes and reveal moments</li>
            <li>City/venue callouts (great for Las Vegas activations)</li>
          </ul>
        </section>

        {/* SECTION 4 */}
        <section className="mb-12 text-left max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-[#FF3B3B] mb-3 font-orbitron text-center">
            Full-Service Production + FAA Compliance
          </h2>
          <p className="text-gray-300 leading-relaxed">
            We handle planning, safety protocols, site coordination, and operational
            logistics. Our team works with your venue and timeline so your show runs
            smoothly, safely, and on schedule — with professional execution from start
            to finish.
          </p>
        </section>

        <section className="mb-12 text-left max-w-3xl mx-auto" aria-labelledby="filming-heading">
          <h2 id="filming-heading" className="text-3xl font-bold text-[#FF3B3B] mb-4 font-orbitron">
            How do you film a corporate drone show for social media?
          </h2>
          <p className="text-gray-300 leading-8">{FILMING_ANSWER}</p>
          <h3 className="mt-7 text-xl font-semibold">Before the show</h3>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-gray-300">
            <li>Choose the main story: a product reveal, sponsor moment, company milestone, or event finale.</li>
            <li>Agree on unobstructed filming positions and access with the venue. Keep camera crews within the agreed audience and production areas.</li>
            <li>Share the formation sequence and reveal cues with the camera team so the logo or message is recorded in full.</li>
            <li>Define vertical and horizontal deliverables, turnaround expectations, credits, and permission to use the footage and brand assets.</li>
          </ul>
          <h3 className="mt-7 text-xl font-semibold">During capture and editing</h3>
          <p className="mt-4 text-gray-300 leading-8">Keep a wide view that contains the full formation, then add audience reactions and venue context where agreed. Check focus and exposure before the reveal rather than relying on automatic settings throughout. If multiple cameras are available, assign different shots so the main formation remains covered.</p>
          <p className="mt-4 text-gray-300 leading-8">A resort product launch might need a vertical social clip, a horizontal event recap, and a version with captions for silent playback. Plan those crops before capture, preserve readable logos, and confirm usage rights for any added music. These are planning options, not a promise that every production package includes filming or editing.</p>
          <p className="mt-4 text-gray-300 leading-8">Ask prospective providers to show actual footage from a comparable event and explain who handles capture, editing, file delivery, and usage permissions.</p>
          <div className="mt-5 flex flex-wrap gap-x-6">
            <Link href="/blog/amazon-prime-the-boys-drone-show" className="inline-flex min-h-11 items-center underline underline-offset-4">See a branded show example →</Link>
            <Link href="/contact?source=corporate-filming-guide" className="inline-flex min-h-11 items-center underline underline-offset-4">Discuss your show and content brief →</Link>
          </div>
        </section>

        {/* CTA */}
        <div className="text-center mt-10">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center text-black font-bold py-4 px-10 rounded-full shadow-lg transform hover:scale-105 transition font-orbitron"
            style={{
              backgroundImage: `linear-gradient(to right, ${BRAND_RED}, white, ${BRAND_RED_LIGHT})`,
              boxShadow: "0 0 30px rgba(255,59,59,0.45)",
            }}
          >
            Request Corporate Event Pricing
          </Link>

          <div className="mt-5 flex justify-center">
            <Link
              href="/events"
              className="inline-flex items-center justify-center py-3 px-8 rounded-full font-orbitron font-bold border border-white/25 text-white hover:bg-white/10 transition"
            >
              Back to Events
            </Link>
          </div>

          <p className="text-gray-400 mt-6 text-sm">
            Operated by Skylight Ads LLC • Las Vegas-based crew • FAA Part 107 • Insured operations
          </p>
        </div>
      </div>
    <p className="my-8 text-center"><Link className="underline" href="/corporate-experiential-marketing">Build an experiential marketing brief</Link></p>
</main>
  );
}
