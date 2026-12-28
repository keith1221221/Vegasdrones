import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const url = "https://www.vegasdrones.com/casino-resort-drone-shows";
const title = "Casino & Resort Drone Shows in Las Vegas | Vegas Drones";
const description = "Plan a drone show for a casino anniversary, VIP dinner or recurring resort event. Compare program ideas, site needs and quote options in Las Vegas and southern Nevada.";
export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, url, images: ["/signweb.jpg"] },
};

const programs = [
  ["VIP dinner", "Time the reveal for dessert. A playing card turns over to reveal a crown, then the loyalty club emblem. Give the host a cue to bring guests to the terrace before the first formation."],
  ["Casino anniversary", "Start with the property’s opening year. Trace the original marquee in lights, then transform it into the current logo. Hold the anniversary number long enough for a group photo."],
  ["Recurring weekends", "Keep a recognizable opening and closing sequence. Rotate the middle scene for a concert, a holiday or a tournament. Ask for separate prices for repeat flights and new choreography."],
];

const questions = [
  ["Can guests watch from a pool deck or rooftop?", "Send photos taken from guest eye level. A clear view from the center of a terrace can disappear under a canopy or behind a hotel tower just a few tables away. Mark both ends of the viewing area on your map."],
  ["Could we use a parking lot or golf course?", "Either can be proposed for review. Mark entrances, cart paths, traffic lanes and spaces the property can close. The flight team still needs to assess the site, airspace and applicable approvals before confirming a location."],
  ["What changes the price of a casino drone show?", "The artwork, number of aircraft, show dates, crew access and site requirements all affect the quote. For a series, request a one-time creative fee, a cost per performance and a breakdown of any travel or staffing charges."],
  ["What about Laughlin, Mesquite or Pahrump?", "Include the property address and a map pin with your inquiry. We review each location individually, including travel, viewing angles and the proposed flight area."],
];

export default function CasinoShows() {
  return (
    <article className="bg-black font-poppins text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "Service", url,
        name: "Casino and resort drone shows", areaServed: "Southern Nevada",
        provider: { "@type": "Organization", name: "Vegas Drones", url: "https://www.vegasdrones.com" },
      }) }} />
      <div className="mx-auto max-w-6xl px-6 pb-20 pt-24 sm:pt-32">
        <header className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.22em] text-[#ff7373]">Las Vegas &amp; Southern Nevada</p>
            <h1 className="font-orbitron text-4xl font-bold leading-tight sm:text-5xl">Casino &amp; resort drone shows</h1>
            <p className="mt-6 text-lg leading-8 text-gray-300">Give guests a reason to step outside together. Turn a casino marquee, a winning hand or a midnight countdown into a show they can watch from your resort.</p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link className="rounded-full bg-[#ff5252] px-6 py-3 font-bold text-black hover:bg-red-300" href="/contact">Request a venue review</Link>
              <Link className="underline underline-offset-4" href="/see-our-shows">Watch our shows</Link>
            </div>
          </div>
          <div className="relative aspect-video overflow-hidden rounded-3xl border border-white/15">
            <Image src="/signweb.jpg" alt="Las Vegas sign in lights against the night sky" fill priority sizes="(min-width: 1024px) 540px, 100vw" className="object-cover" />
          </div>
        </header>
        <section className="mt-20">
          <h2 className="font-orbitron text-2xl font-bold sm:text-3xl">Three ways to build the evening</h2>
          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {programs.map(([label, text], i) => (
              <div key={label} className="rounded-2xl border border-white/15 bg-white/5 p-6">
                <span className="font-orbitron text-sm text-[#ff7373]">0{i+1}</span>
                <h3 className="mb-3 mt-5 text-xl font-semibold">{label}</h3>
                <p className="leading-7 text-gray-300">{text}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="mt-20 grid gap-8 lg:grid-cols-3">
          <h2 className="font-orbitron text-2xl font-bold">Planning your show</h2>
          <div className="space-y-7 lg:col-span-2">
            {questions.map(([q,a]) => <div key={q} className="border-t border-white/20 pt-5">
              <h3 className="text-lg font-semibold">{q}</h3><p className="mt-2 leading-7 text-gray-300">{a}</p>
            </div>)}
            <div className="flex flex-wrap gap-5 text-[#ff8585] underline underline-offset-4">
              <Link href="/las-vegas-drone-show-cost">Pricing guide</Link>
              <Link href="/faa-drone-show-permits-las-vegas">Permits and airspace</Link>
              <Link href="/drone-shows-vs-fireworks">Compare fireworks</Link>
            </div>
          </div>
        </section>
        <section className="mt-16 rounded-3xl border border-red-400/30 bg-red-950/30 p-8">
          <h2 className="font-orbitron text-2xl font-bold">Start with the view from your property</h2>
          <p className="my-5 max-w-3xl leading-7 text-gray-200">Share the property name, date, preferred show time, guest count and where guests will watch. Tell us which logo or moment matters most and whether you want one performance or a series.</p>
          <Link href="/contact" className="inline-block rounded-full bg-white px-6 py-3 font-bold text-black hover:bg-red-100">Get a resort show quote</Link>
        </section>
      </div>
    </article>
  );
}
