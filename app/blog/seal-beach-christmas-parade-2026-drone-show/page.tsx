import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const show = {
  "slug": "seal-beach-christmas-parade-2026-drone-show",
  "event": "Seal Beach Christmas Parade 2026",
  "month": "December 2026",
  "title": "Seal Beach Christmas Parade 2026: A Red, White and Blue Drone Show",
  "description": "See how 160 drones opened Seal Beach’s 2026 Christmas Parade night with a seal in a Santa hat, a waving flag, an eagle and an overstuffed stocking.",
  "intro": "Before the parade stepped off on December 4, 2026, Seal Beach looked up. A 160-drone show over the water took this year’s parade theme, “A Red, White and Blue Christmas,” and wrote it across the sky.",
  "facts": [
    {
      "label": "Fleet",
      "value": "160 drones"
    },
    {
      "label": "Location",
      "value": "Seal Beach, California"
    },
    {
      "label": "Occasion",
      "value": "48th annual Christmas Parade"
    }
  ],
  "sections": [
    {
      "heading": "The theme, written in lights",
      "paragraphs": [
        "The show began with a star, then spelled out the parade theme a few words at a time. “Christmas” arrived in green with a Santa hat resting on the C.",
        "Next came a nod to the nation’s 250th year: the number 1776 ringed by stars, an early American flag that changed into today’s, a shooting star and an eagle with red, white and blue wings."
      ]
    },
    {
      "heading": "Then it was all holidays",
      "paragraphs": [
        "The second half belonged to the season. Santa, a menorah, snowflakes and a snowman each had a turn, followed by a stocking packed with a teddy bear, a present and a candy cane.",
        "The most local moment was a smiling seal in a Santa hat. No one had to ask which town it was for."
      ]
    }
  ],
  "closing": {
    "heading": "Already have a theme? Start there.",
    "paragraphs": [
      "Most community events choose a theme months ahead. A drone show can put those exact words and pictures in the sky, so the show feels like part of the event instead of an extra.",
      "Vegas Drones is based in Las Vegas and creates custom drone shows for parades, tree lightings, festivals and private events in Nevada, California and beyond.",
      "Produced by Vegas Drones in collaboration with Sky Harmony Drone Shows."
    ]
  },
  "photos": [
    {
      "file": "seal-in-santa-hat",
      "alt": "Drones form a smiling green seal wearing a red Santa hat",
      "caption": "Seal Beach’s own holiday mascot."
    },
    {
      "file": "drones-at-sunset",
      "alt": "Rows of drones glow green on the ground at sunset before the show",
      "caption": "Ready on the ground as the sun goes down."
    },
    {
      "file": "christmas",
      "alt": "Drones spell Christmas in green with a Santa hat on the letter C",
      "caption": "The parade theme, spelled out."
    },
    {
      "file": "american-flag",
      "alt": "Drones form an early American flag with a circle of stars",
      "caption": "An early American flag."
    },
    {
      "file": "eagle",
      "alt": "Drones form an eagle with red, white and blue wings above the coast",
      "caption": "An eagle over the coastline."
    },
    {
      "file": "menorah",
      "alt": "Drones form a menorah in gold and blue-green above the coast",
      "caption": "A menorah lights up the sky."
    },
    {
      "file": "snowman",
      "alt": "Drones form a waving snowman with a blue hat and red scarf",
      "caption": "A snowman waves hello."
    },
    {
      "file": "stocking",
      "alt": "Drones form a red stocking filled with a teddy bear, a present and a candy cane",
      "caption": "A stocking filled to the top."
    },
    {
      "file": "teddy-bear",
      "alt": "Drones form a teddy bear with a red bow tie",
      "caption": "The teddy bear gets a moment too."
    }
  ],
  "clips": [
    {
      "file": "seal-reveal",
      "name": "The Seal Beach seal",
      "caption": "The seal gets its Santa hat."
    },
    {
      "file": "eagle-flight",
      "name": "The eagle",
      "caption": "A red, white and blue eagle takes shape."
    }
  ],
  "sourceLink": {
    "text": "Read the community notice about the 2026 parade and drone show",
    "url": "https://www.lwweekly.com/2026/12/02/christmas-parade-and-drone-show-is-friday-dec-4"
  },
  "ctaHeading": "Put your theme in the sky",
  "ctaText": "Tell us your event date, location and theme. We’ll help you turn it into a show."
};
const canonical = `https://www.vegasdrones.com/blog/${show.slug}`;
const media = `/shows/${show.slug}`;
const [hero, ...photos] = show.photos;
export const metadata: Metadata = {
  title: `${show.title} | Vegas Drones`, description: show.description,
  alternates: { canonical },
  openGraph: { title: show.title, description: show.description, url: canonical, type: "article", siteName: "Vegas Drones", images: [{ url: `${media}/${hero.file}.jpg`, width: 1920, height: 1080, alt: hero.alt }] },
  twitter: { card: "summary_large_image", title: show.title, description: show.description, images: [`${media}/${hero.file}.jpg`] },
};
const heading = "font-orbitron text-2xl font-bold text-white";
export default function ShowRecap() {
  const schema = { "@context": "https://schema.org", "@type": "Article", headline: show.title, description: show.description, image: [`https://www.vegasdrones.com${media}/${hero.file}.jpg`], author: { "@type": "Organization", name: "Vegas Drones" }, publisher: { "@type": "Organization", name: "Vegas Drones" }, mainEntityOfPage: canonical };
  return <main className="bg-black text-white font-poppins">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <article className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-gray-400"><Link href="/blog" className="hover:text-white">Blog</Link><span aria-hidden="true"> / </span><span>{show.event}</span></nav>
      <header className="max-w-4xl">
        <p className="text-sm uppercase tracking-widest text-[#FF6A6A]">Show recap · {show.month}</p>
        <h1 className="mt-4 font-orbitron text-3xl font-bold leading-tight sm:text-5xl">{show.title}</h1>
        <p className="mt-6 text-lg leading-relaxed text-gray-300">{show.intro}</p>
      </header>
      <figure className="mt-10 overflow-hidden rounded-2xl border border-white/10">
        <Image src={`${media}/${hero.file}.jpg`} alt={hero.alt} width={1920} height={1080} priority className="h-auto w-full" sizes="(max-width: 1200px) 100vw, 1152px" />
        <figcaption className="p-4 text-sm text-gray-400">{hero.caption}</figcaption>
      </figure>
      <dl className="my-10 grid grid-cols-1 gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 sm:grid-cols-3">
        {show.facts.map(({ label, value }) => <div key={label}><dt className="text-sm text-gray-400">{label}</dt><dd className="mt-1 font-semibold">{value}</dd></div>)}
      </dl>
      <div className="max-w-3xl space-y-6 text-gray-300 leading-relaxed">
        {show.sections.map(section => <section key={section.heading} className="space-y-6"><h2 className={heading}>{section.heading}</h2>{section.paragraphs.map(text => <p key={text}>{text}</p>)}</section>)}
      </div>
      {show.clips.length > 0 && <section className="mt-10">
        <h2 className={heading}>Watch the show</h2>
        <div className="my-6 grid gap-6 md:grid-cols-2">
          {show.clips.map(clip => <figure key={clip.file} className="overflow-hidden rounded-2xl border border-white/10 bg-white/5"><video controls playsInline preload="none" poster={`${media}/${clip.file}-poster.jpg`} aria-label={clip.name} className="aspect-video w-full bg-black object-contain"><source src={`${media}/${clip.file}.mp4`} type="video/mp4" /><a href={`${media}/${clip.file}.mp4`}>Download {clip.name}</a></video><figcaption className="p-4"><h3 className="font-semibold">{clip.name}</h3><p className="mt-1 text-sm text-gray-400">{clip.caption}</p></figcaption></figure>)}
        </div>
      </section>}
      {photos.length > 0 && <section className="mt-10">
        <h2 className={`mb-6 ${heading}`}>Show photos</h2>
        <div className="grid gap-6 md:grid-cols-2">{photos.map(photo => <figure key={photo.file} className="overflow-hidden rounded-2xl border border-white/10"><Image src={`${media}/${photo.file}.jpg`} alt={photo.alt} width={1920} height={1080} sizes="(max-width: 768px) 100vw, 50vw" className="h-auto w-full" /><figcaption className="p-4 text-sm text-gray-400">{photo.caption}</figcaption></figure>)}</div>
      </section>}
      <div className="mt-10 max-w-3xl space-y-6 text-gray-300 leading-relaxed">
        <h2 className={heading}>{show.closing.heading}</h2>
        {show.closing.paragraphs.map(text => <p key={text}>{text}</p>)}
        {show.sourceLink.url && <p className="text-sm"><a className="text-[#FF6A6A] underline underline-offset-4" href={show.sourceLink.url}>{show.sourceLink.text}</a></p>}
      </div>
      <section className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
        <h2 className="font-orbitron text-2xl font-bold">{show.ctaHeading}</h2>
        <p className="mt-3 max-w-2xl text-gray-300">{show.ctaText}</p>
        <Link href="/contact" className="mt-6 inline-flex rounded-full bg-[#FF3B3B] px-7 py-3 font-bold text-white hover:bg-[#FF6A6A]">Plan your drone show</Link>
      </section>
    </article>
  </main>;
}
