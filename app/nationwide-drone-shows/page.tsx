import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const base = "https://www.vegasdrones.com";
const canonical = `${base}/nationwide-drone-shows`;
const title = "Nationwide Drone Light Shows for Cities, Fairs & Festivals";
const description = "Vegas Drones travels nationwide with custom drone light shows for July 4, town festivals, fairs and holiday parades. See real community shows and check your date.";
const heroImage = "/shows/pioche-labor-day/pioche.jpg";
const contact = "/contact?source=nationwide-drone-shows";
const button = "inline-flex min-h-12 items-center justify-center rounded-full bg-[#FF3B3B] px-7 py-4 text-center font-bold text-white hover:bg-[#d92d2d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";
const textLink = "inline-flex min-h-11 items-center font-semibold text-white underline underline-offset-4";

export const metadata: Metadata = {
  title: `${title} | Vegas Drones`,
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, type: "website", siteName: "Vegas Drones", images: [{ url: heroImage, width: 1920, height: 1080, alt: "155 drones spell Pioche above the Nevada town at night" }] },
  twitter: { card: "summary_large_image", title, description, images: [heroImage] },
};

const shows = [
  {
    place: "Pioche, Nevada",
    name: "Labor Day 2026",
    count: 155,
    image: "/shows/pioche-labor-day/eagle.jpg",
    alt: "Drones form a red, white and blue eagle above Pioche",
    text: "The town’s own name, an American flag, an eagle and a rocket, all part of a long-running hometown weekend.",
    href: "/blog/pioche-labor-day-2026-drone-show",
  },
  {
    place: "Seal Beach, California",
    name: "Christmas Parade 2026",
    count: 160,
    image: "/shows/seal-beach-christmas-parade-2026-drone-show/seal-in-santa-hat.jpg",
    alt: "Drones form a seal wearing a Santa hat above Seal Beach",
    text: "The parade theme was “A Red, White and Blue Christmas,” so the sky had a seal in a Santa hat, a flag and an eagle.",
    credit: "In collaboration with Sky Harmony Drone Shows.",
    href: "/blog/seal-beach-christmas-parade-2026-drone-show",
  },
  {
    place: "Seal Beach, California",
    name: "Christmas Parade 2025",
    count: 155,
    image: "/shows/seal-beach-christmas-parade-2025-drone-show/seal-beach.jpg",
    alt: "Drones draw a seal above the word Beach",
    text: "A beach town Christmas: a skateboarding Santa, a surfing snowman and a picture that spelled the town’s name.",
    credit: "In collaboration with Sky Harmony Drone Shows.",
    href: "/blog/seal-beach-christmas-parade-2025-drone-show",
  },
];

const occasions = [
  ["July 4 and patriotic events", "Flags, eagles, 1776 and your town’s name. Fly it on its own, or pair it with music and the rest of your evening."],
  ["Fairs and festivals", "Give the crowd a reason to stay for the last hour, with the festival’s name and sponsors’ logos in the sky."],
  ["Christmas and holiday parades", "Santa, snowmen and a local touch nobody else could use, before the parade or after it."],
  ["Town birthdays and anniversaries", "Tell the story in pictures: the founding year, a landmark, the mascot and a finish everyone photographs."],
];

const steps = [
  ["Send the basics", "Your town, a map pin, the date, a rough crowd size and your budget range. A backup date helps too."],
  ["We check the site", "We look at the airspace, launch space, crowd distance and viewing angles, then tell you what will work there."],
  ["You see the show first", "We turn your ideas into an animated preview, so your committee can review it before show night."],
  ["We bring everything", "Our crew arrives with the drones and equipment, sets up, flies the show and packs out."],
];

const faqs = [
  ["Do you really travel anywhere in the country?", "Yes. We are based in Las Vegas and take requests from anywhere in the United States. Every location needs a site and airspace review, so we confirm that your venue and date will work before you commit."],
  ["What does a show cost outside Las Vegas?", "Custom shows are quoted by event. Your price depends on the number of drones, the custom artwork, travel and what the site needs. Travel is listed in your proposal."],
  ["How much space do you need?", "It depends on the size of the show. Our 155-drone show plan for Lake Havasu City used a launch area of roughly 50 by 30 feet, plus a safety area kept clear of the crowd. Send a map pin and we will look at your site."],
  ["What happens if the weather is bad?", "Wind and rain can delay a show. We talk through a backup time or date while planning, so everyone knows the plan before show day."],
  ["Can sponsors help pay for it?", "Many events use sponsors. Sponsor logos can be part of the show, which gives them something to be seen with and photographed."],
  ["Are you insured?", "Yes. We operate under FAA Part 107 and are insured. We can provide a certificate of insurance for your city or venue."],
];

export default function NationwideDroneShowsPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Nationwide drone light shows", description, url: canonical, provider: { "@type": "Organization", name: "Vegas Drones", url: base }, areaServed: { "@type": "Country", name: "United States" } },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: base }, { "@type": "ListItem", position: 2, name: "Nationwide Drone Shows", item: canonical }] },
    ],
  };
  return (
    <main className="bg-black pb-20 pt-16 text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-12 lg:grid-cols-2">
        <div>
          <p className="text-sm uppercase tracking-widest text-[#FF6A6A]">We fly nationwide</p>
          <h1 className="mt-4 font-orbitron text-3xl font-bold leading-tight sm:text-5xl">Your town’s name, lit up in the sky</h1>
          <p className="mt-6 text-lg leading-8 text-gray-300">Vegas Drones brings Las Vegas-quality drone shows to cities, fairs and festivals across the country. Every show is built around your town and your event.</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href={contact} className={button}>Check My Date</Link>
            <a href="#shows" className={textLink}>See our community shows</a>
          </div>
          <p className="mt-5 text-sm leading-6 text-gray-400">FAA Part 107 · Insured · Custom shows quoted by event, with travel listed in your quote</p>
        </div>
        <figure>
          <Image src={heroImage} alt="155 drones spell Pioche above the Nevada town at night" width={1920} height={1080} priority sizes="(min-width: 1024px) 50vw, 100vw" className="h-auto w-full rounded-3xl" />
          <figcaption className="mt-3 text-sm text-gray-400">Labor Day 2026 in Pioche, Nevada.</figcaption>
        </figure>
      </section>

      <section id="shows" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-12">
        <h2 className="font-orbitron text-2xl font-bold sm:text-3xl">Towns we’ve lit up</h2>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-gray-300">Real photos from real community events, each one designed for the place it flew.</p>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {shows.map((show) => (
            <article key={show.href} className="flex flex-col overflow-hidden rounded-2xl border border-white/15 bg-white/5">
              <Image src={show.image} alt={show.alt} width={1920} height={1080} sizes="(min-width: 768px) 33vw, 100vw" className="h-auto w-full" />
              <div className="flex flex-1 flex-col p-6">
                <p className="text-sm text-[#FF6A6A]">{show.place} · {show.count} drones</p>
                <h3 className="mt-2 text-xl font-bold">{show.name}</h3>
                <p className="mt-3 leading-7 text-gray-300">{show.text}</p>
                {show.credit && <p className="mt-3 text-sm text-gray-400">{show.credit}</p>}
                <Link href={show.href} className={`${textLink} mt-auto pt-4`}>See the full show<span className="sr-only">: {show.place}, {show.name}</span></Link>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8 rounded-2xl border border-white/15 p-6 sm:p-8">
          <p className="text-sm text-[#FF6A6A]">Lake Havasu City, Arizona · 160 drones</p>
          <h3 className="mt-2 text-xl font-bold">Boat Parade of Lights weekend, December 2026</h3>
          <p className="mt-3 max-w-3xl leading-7 text-gray-300">With strong wind forecast for Saturday, we moved the show up to Friday night so it could still fly.</p>
          <p className="mt-3 text-sm text-gray-400">In collaboration with Sky Harmony Drone Shows.</p>
          <Link href="/blog/lake-havasu-boat-parade-of-lights-2026-drone-show" className={`${textLink} mt-3 mr-6`}>See the Lake Havasu show</Link>
          <a href="https://www.youtube.com/watch?v=55qI1yqFUzk" target="_blank" rel="noopener noreferrer" className={`${textLink} mt-3`}>Watch RiverScene Magazine’s video</a>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="font-orbitron text-2xl font-bold sm:text-3xl">Made for the nights your town looks forward to</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {occasions.map(([name, text]) => <article key={name} className="rounded-2xl border border-white/15 bg-white/5 p-6"><h3 className="text-xl font-bold">{name}</h3><p className="mt-3 leading-7 text-gray-300">{text}</p></article>)}
        </div>
        <p className="mt-8 max-w-3xl leading-7 text-gray-300">Dry conditions or a fireworks ban? A drone show makes its pictures with LED lights, so there are no shells to launch and no fallout to clean up. <Link href="/drone-shows-vs-fireworks" className="font-semibold text-white underline underline-offset-4">Compare drones and fireworks</Link>.</p>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="font-orbitron text-2xl font-bold sm:text-3xl">How it works when we come to you</h2>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([name, text], index) => <li key={name} className="border-t-2 border-[#FF3B3B] pt-5"><p className="font-orbitron text-[#FF6A6A]" aria-hidden="true">{index + 1}</p><h3 className="mt-2 text-lg font-bold">{name}</h3><p className="mt-3 leading-7 text-gray-300">{text}</p></li>)}
        </ol>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-12">
        <h2 className="font-orbitron text-2xl font-bold sm:text-3xl">Questions event planners ask</h2>
        <div className="mt-8 space-y-4">
          {faqs.map(([question, answer]) => <details key={question} className="rounded-2xl border border-white/15 p-5"><summary className="cursor-pointer text-lg font-semibold">{question}</summary><p className="mt-4 leading-7 text-gray-300">{answer}</p></details>)}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="rounded-3xl border border-white/15 bg-white/5 p-7 sm:p-10">
          <h2 className="font-orbitron text-2xl font-bold sm:text-3xl">What would your town put in the sky?</h2>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-gray-300">Tell us where you are and when your event is. We’ll let you know if the date is open and what a show there could look like.</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href={contact} className={button}>Check My Date</Link>
            <a href="mailto:keith@vegasdrones.com?subject=Drone%20show%20for%20our%20town" className={textLink}>keith@vegasdrones.com</a>
          </div>
        </div>
      </section>
    </main>
  );
}
