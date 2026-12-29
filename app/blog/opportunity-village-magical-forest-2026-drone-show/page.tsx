import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const show = {
  "slug": "opportunity-village-magical-forest-2026-drone-show",
  "event": "Magical Forest 2026",
  "month": "December 2026",
  "title": "A Drone Show Over the Magical Forest: 160 Drones for Opportunity Village",
  "description": "See the 160-drone holiday show Vegas Drones donated to Opportunity Village’s Magical Forest in Las Vegas on December 19, 2026.",
  "intro": "On Saturday, December 19, 2026, guests at Opportunity Village’s Magical Forest had one more light display to see, and it was above them. Vegas Drones donated a 160-drone holiday show, the first drone show over the park.",
  "facts": [
    {
      "label": "Fleet",
      "value": "160 drones"
    },
    {
      "label": "Location",
      "value": "Las Vegas, Nevada"
    },
    {
      "label": "Occasion",
      "value": "Opportunity Village’s Magical Forest"
    }
  ],
  "sections": [
    {
      "heading": "The forest, redrawn in the sky",
      "paragraphs": [
        "The show opened by spelling out “Magical” and “Forest” in red and green, then grew a small forest of its own. Next came the Opportunity Village logo, with two yellow figures joined together above the blue letters.",
        "From there it was a tour of the season: an ornament, a waving snowman, a gingerbread man, a reindeer, Santa, a snow globe with a tiny house inside, a steam train and a teddy bear."
      ]
    },
    {
      "heading": "It takes a village",
      "paragraphs": [
        "The ending was written for the people the park supports. The drones spelled “It takes a village,” then “Donate now,” then Opportunity Village’s name beneath a small rooftop.",
        "Opportunity Village is a Las Vegas nonprofit that serves people with intellectual disabilities. The Magical Forest has been a local holiday tradition for more than 30 years, and every ticket supports that work."
      ]
    }
  ],
  "closing": {
    "heading": "A show that says something",
    "paragraphs": [
      "For a fundraiser, the pictures can do more than decorate the sky. A logo, a thank-you or a simple request to give can all be part of the story, at the moment everyone is looking up.",
      "Vegas Drones is based in Las Vegas and creates custom drone shows for nonprofits, holiday events, festivals and companies."
    ]
  },
  "photos": [
    {
      "file": "opportunity",
      "alt": "Drones spell Opportunity in green beneath a small rooftop",
      "caption": "The finale: Opportunity Village’s name under one roof."
    },
    {
      "file": "magical",
      "alt": "Drones spell Magical in red and green script above the park",
      "caption": "The opening word, above the park."
    },
    {
      "file": "ov-logo",
      "alt": "Drones form two yellow figures above the blue letters O and V",
      "caption": "The Opportunity Village logo."
    },
    {
      "file": "snowman",
      "alt": "Drones form a waving snowman with a blue hat and red scarf",
      "caption": "A snowman waves to the crowd."
    },
    {
      "file": "reindeer",
      "alt": "Drones form a reindeer with yellow antlers and a red collar",
      "caption": "A reindeer looks out over the park."
    },
    {
      "file": "snow-globe",
      "alt": "Drones form a snow globe with a house and trees above lit trees and buildings",
      "caption": "A snow globe over the holiday lights."
    },
    {
      "file": "train",
      "alt": "Drones form a red and green steam train with a puff of white smoke",
      "caption": "The holiday train rolls through."
    },
    {
      "file": "it-takes-a",
      "alt": "Drones spell It Takes A in green, yellow and pink",
      "caption": "“It takes a…”"
    },
    {
      "file": "village",
      "alt": "Drones spell village above three small houses",
      "caption": "“…village.”"
    }
  ],
  "clips": [
    {
      "file": "magical-forest",
      "name": "Magical Forest",
      "caption": "The park’s name appears one word at a time."
    },
    {
      "file": "ov-logo-reveal",
      "name": "The Opportunity Village logo",
      "caption": "Two figures and two letters come together."
    }
  ],
  "sourceLink": {
    "text": "Learn about the Magical Forest and Opportunity Village",
    "url": "https://www.opportunityvillage.org/ovevents/magical-forest"
  },
  "ctaHeading": "Planning a fundraiser or holiday event?",
  "ctaText": "Tell us your date, location and what you want people to remember. We’ll help you put it in the sky."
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
