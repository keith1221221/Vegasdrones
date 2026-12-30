import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const show = {
  "slug": "lake-havasu-boat-parade-of-lights-2026-drone-show",
  "event": "Lake Havasu Boat Parade of Lights 2026",
  "month": "December 2026",
  "title": "Lake Havasu Boat Parade of Lights 2026: London Bridge in Drones",
  "description": "See how 160 drones opened Lake Havasu City’s 2026 Boat Parade of Lights weekend with London Bridge, a palm tree, Santa and a teddy bear with a candy cane.",
  "intro": "Some shows stay with you, and Lake Havasu is one of them. On December 11, 2026, we flew 160 drones over Lake Havasu City to open Boat Parade of Lights weekend, and the community made us feel welcome from the start.",
  "facts": [
    {
      "label": "Fleet",
      "value": "160 drones"
    },
    {
      "label": "Location",
      "value": "Lake Havasu City, Arizona"
    },
    {
      "label": "Occasion",
      "value": "Boat Parade of Lights weekend"
    }
  ],
  "sections": [
    {
      "heading": "Thank you, Lake Havasu",
      "paragraphs": [
        "What we’ll remember most is the support. So many people got behind this show, and we felt it the whole way through. To the organizers, the volunteers, the local media and everyone who came out to watch: thank you.",
        "We wanted the show to feel like it belonged to Havasu. That’s why we put the city’s name and London Bridge in the sky, along with a palm tree dressed up for the holidays."
      ]
    },
    {
      "heading": "Ready for both nights",
      "paragraphs": [
        "The original plan was Saturday, the night of the boat parade. When the forecast called for strong wind, we moved the show up to Friday and got it in the air.",
        "We were prepared to fly both nights if a window presented itself. Saturday’s weather didn’t cooperate, but we were ready.",
        "A change like that only works when everyone pulls together, and they did."
      ]
    },
    {
      "heading": "A great event to be part of",
      "paragraphs": [
        "The Boat Parade of Lights is a tradition people here clearly love. Families, neighbors and visitors come together on the water, and the boats are decorated with real care. We were proud to be a small part of it, and we’d love to come back."
      ]
    }
  ],
  "closing": {
    "heading": "Bringing a community together?",
    "paragraphs": [
      "Nights like this are why we do what we do. If your town has a tradition people look forward to all year, we’d love to help you add to it.",
      "Vegas Drones is based in Las Vegas and creates custom drone shows for parades, festivals, cities and resorts in Arizona and across the country.",
      "Produced by Vegas Drones in collaboration with Sky Harmony Drone Shows. Photos and video by La’Erica Conner-Sims."
    ]
  },
  "photos": [
    {
      "file": "london-bridge",
      "alt": "Drones form London Bridge with three arches in green, gold and red",
      "caption": "London Bridge, drawn in lights. Photo: La’Erica Conner-Sims."
    },
    {
      "file": "lake-havasu",
      "alt": "Drones spell Lake Havasu in green, gold and red",
      "caption": "The city’s name over the hills. Photo: La’Erica Conner-Sims."
    },
    {
      "file": "parade-of",
      "alt": "Drones spell Parade of in red, gold and green script with stars",
      "caption": "“Parade of…” Photo: La’Erica Conner-Sims."
    },
    {
      "file": "lights",
      "alt": "Drones spell Lights in green and red script with four gold stars",
      "caption": "“…Lights.” Photo: La’Erica Conner-Sims."
    },
    {
      "file": "palm-tree",
      "alt": "Drones form a green palm tree with colored lights in its leaves",
      "caption": "A palm tree dressed for the holidays. Photo: La’Erica Conner-Sims."
    },
    {
      "file": "snow-globe",
      "alt": "Drones form a snow globe with a small house and two green trees",
      "caption": "A snow globe with a little house inside. Photo: La’Erica Conner-Sims."
    },
    {
      "file": "santa",
      "alt": "Drones form Santa’s face with a red hat",
      "caption": "Santa checks in on the crowd. Photo: La’Erica Conner-Sims."
    },
    {
      "file": "snowman",
      "alt": "Drones form a waving snowman with a blue hat and red scarf",
      "caption": "A snowman says hello. Photo: La’Erica Conner-Sims."
    },
    {
      "file": "teddy-bear-photo",
      "alt": "Drones form a teddy bear with a red bow tie holding a candy cane",
      "caption": "A teddy bear with a candy cane. Photo: La’Erica Conner-Sims."
    }
  ],
  "clips": [
    {
      "file": "welcome-to-lake-havasu",
      "name": "Welcome to Lake Havasu",
      "caption": "The opening words, from “Welcome to” through “Parade of Lights.” Video: La’Erica Conner-Sims."
    },
    {
      "file": "london-bridge-forms",
      "name": "London Bridge",
      "caption": "The bridge comes together and changes color. Video: La’Erica Conner-Sims."
    },
    {
      "file": "teddy-bear",
      "name": "The teddy bear",
      "caption": "A bear appears, then lifts a candy cane for a taste. Video: La’Erica Conner-Sims."
    },
    {
      "file": "candy-canes",
      "name": "Candy canes",
      "caption": "Giant candy canes fold inward to make a flower. Video: La’Erica Conner-Sims."
    }
  ],
  "sourceLink": {
    "text": "Read the local news story about the show",
    "url": "https://www.havasunews.com/news/video-holiday-cheer-takes-flight-with-havasu-drone-show-at-london-bridge-resort/article_cf11efa2-2cae-4bcd-9dcd-2893fc0bfe34.html"
  },
  "ctaHeading": "Planning a parade or city event?",
  "ctaText": "Tell us your date, location and what your town is known for. We’ll help you put it in the sky."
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
