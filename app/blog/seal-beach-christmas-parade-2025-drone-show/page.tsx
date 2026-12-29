import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const show = {
  "slug": "seal-beach-christmas-parade-2025-drone-show",
  "event": "Seal Beach Christmas Parade",
  "month": "December 2025",
  "title": "Seal Beach Christmas Parade 2025: A Beach Town Holiday Drone Show",
  "description": "See how 155 drones brought a surfing snowman, a skateboarding Santa and Seal Beach’s own name to the city’s 2025 Christmas Parade night.",
  "intro": "On December 5, 2025, Seal Beach’s Christmas Parade night included a 155-drone show over the beach. The holiday favorites were there, along with a few touches that could only belong to a Southern California beach town.",
  "facts": [
    {
      "label": "Fleet",
      "value": "155 drones"
    },
    {
      "label": "Location",
      "value": "Seal Beach, California"
    },
    {
      "label": "Occasion",
      "value": "47th annual Christmas Parade"
    }
  ],
  "sections": [
    {
      "heading": "Christmas, the Seal Beach way",
      "paragraphs": [
        "The town’s name became a picture: a glowing seal sitting above the word “Beach.” It took a second to read, and it could not have been made for anywhere else.",
        "The rest of the show mixed Christmas with life by the water. A snowman rode a surfboard. Santa rode a skateboard. An elf went fishing, and a palm tree lit up in green with small colored lights in its leaves."
      ]
    },
    {
      "heading": "Part of a long-running tradition",
      "paragraphs": [
        "This was the city’s 47th annual Christmas Parade. The Seal Beach Sun reported that an estimated 11,000 people watched the parade, which had 79 entries.",
        "The drone show gave the evening a second place to look: up."
      ]
    }
  ],
  "closing": {
    "heading": "Planning a holiday event for your town?",
    "paragraphs": [
      "Start with what people already love about the place. A local landmark, a mascot, a pastime or the town’s own name can sit right beside Santa and the snowflakes.",
      "Vegas Drones is based in Las Vegas and creates custom drone shows for parades, tree lightings, festivals and private events in Nevada, California and beyond.",
      "Produced by Vegas Drones in collaboration with Sky Harmony Drone Shows."
    ]
  },
  "photos": [
    {
      "file": "seal-beach",
      "alt": "Drones form a green seal above the word Beach while people in Santa hats watch",
      "caption": "Seal Beach’s name, written as a picture."
    },
    {
      "file": "surfing-snowman",
      "alt": "Drones form a snowman in a red top hat riding a blue surfboard",
      "caption": "A snowman catches a wave."
    },
    {
      "file": "skateboarding-santa",
      "alt": "Drones form Santa Claus riding a skateboard",
      "caption": "Santa takes the skateboard."
    },
    {
      "file": "palm-tree",
      "alt": "Drones form a green palm tree with small colored lights in its leaves",
      "caption": "A palm tree dressed for Christmas."
    },
    {
      "file": "fishing-elf",
      "alt": "Drones form an elf in a green hat holding a fishing rod",
      "caption": "An elf goes fishing."
    },
    {
      "file": "merry-xmas",
      "alt": "Drones spell Merry Xmas in red and green above a blue ornament",
      "caption": "A holiday greeting in red and green."
    },
    {
      "file": "santa",
      "alt": "Drones form Santa Claus waving with a red sack over his shoulder",
      "caption": "Santa waves to the crowd."
    }
  ],
  "clips": [
    {
      "file": "seal-beach-reveal",
      "name": "The Seal Beach reveal",
      "caption": "The town’s name appears over the crowd."
    },
    {
      "file": "santa-on-a-skateboard",
      "name": "Santa on a skateboard",
      "caption": "A beach town take on a holiday favorite."
    }
  ],
  "sourceLink": {
    "text": "Read the Seal Beach Sun’s report on the 2025 parade",
    "url": "https://www.sunnews.org/seal-beach-holds-47th-christmas-parade/"
  },
  "ctaHeading": "Put your town in the show",
  "ctaText": "Tell us your event date, location and what makes your community different. We’ll help you turn it into a show."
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
