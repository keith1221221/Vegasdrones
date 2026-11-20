import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { RegionalShowGuide as Guide } from "@/lib/regionalShowGuides";

const base = "https://www.vegasdrones.com";
export function regionalGuideMetadata(guide: Guide): Metadata {
  const url = `${base}/${guide.slug}-drone-shows`;
  return {
    title: guide.title, description: guide.description,
    alternates: { canonical: url },
    openGraph: { title: guide.title, description: guide.description, url, type: "website", images: [{ url: guide.example.image, alt: guide.example.alt }] },
    twitter: { card: "summary_large_image", title: guide.title, description: guide.description, images: [guide.example.image] },
  };
}
const button = "inline-flex min-h-12 items-center justify-center rounded-full bg-[#FF3B3B] px-7 py-4 font-bold text-white hover:bg-[#d92d2d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";
export default function RegionalShowGuide({ guide }: { guide: Guide }) {
  const href = `/contact?market=${guide.slug}&source=${guide.slug}-drone-shows`;
  const url = `${base}/${guide.slug}-drone-shows`;
  return <main className="bg-black pb-20 pt-28 text-white">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": [
      { "@type": "Service", name: `${guide.name} drone light shows`, description: guide.description, url, provider: { "@type": "Organization", name: "Vegas Drones", url: base }, areaServed: { "@type": "State", name: guide.name } },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: base }, { "@type": "ListItem", position: 2, name: `${guide.name} Drone Shows`, item: url }] }
    ] }).replace(/</g, "\\u003c") }} />
    <header className="mx-auto max-w-5xl px-6 py-10 sm:py-14">
      <Link href="/#travel" className="text-sm text-gray-300 underline underline-offset-4">Travel &amp; service areas</Link>
      <p className="mt-7 text-sm uppercase tracking-widest text-[#FF6A6A]">{guide.name} event planning</p>
      <h1 className="mt-4 max-w-4xl font-orbitron text-4xl font-bold leading-tight sm:text-5xl">{guide.heading}</h1>
      <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-300">{guide.intro}</p>
      <Link href={href} className={`${button} mt-7`}>Discuss My {guide.name} Event</Link>
      <p className="mt-4 text-sm text-gray-400">Las Vegas-based crew · Travel quoted for your event · Site review required</p>
    </header>
    <div className="mx-auto max-w-5xl px-6">
      <nav aria-label="On this page" className="flex flex-wrap gap-x-6 gap-y-2 border-y border-white/15 py-4 text-sm">{guide.sections.map((section, i) => <a key={section.title} href={`#planning-${i + 1}`} className="inline-flex min-h-11 items-center underline underline-offset-4">{section.title}</a>)}<a href="#event-brief" className="inline-flex min-h-11 items-center underline underline-offset-4">Event checklist</a></nav>
      <p className="mt-8 max-w-3xl leading-7 text-gray-400">{guide.audience}</p>
      {guide.sections.map((section, i) => <section id={`planning-${i + 1}`} key={section.title} className="scroll-mt-28 py-10 sm:py-12"><h2 className="max-w-3xl font-orbitron text-2xl font-bold sm:text-3xl">{section.title}</h2>{section.paragraphs.map(paragraph => <p key={paragraph} className="mt-5 max-w-3xl text-lg leading-8 text-gray-300">{paragraph}</p>)}</section>)}
      <section className="py-10"><h2 className="font-orbitron text-2xl font-bold sm:text-3xl">{guide.comparison.heading}</h2><div className="mt-6 overflow-x-auto rounded-2xl border border-white/15" tabIndex={0} role="region" aria-label={`${guide.name} event planning comparison`}><table className="w-full min-w-[620px] text-left text-sm leading-6"><caption className="sr-only">{guide.comparison.heading}</caption><thead className="bg-white/10"><tr>{guide.comparison.columns.map(column => <th key={column} scope="col" className="p-4">{column}</th>)}</tr></thead><tbody>{guide.comparison.rows.map(([label, first, second]) => <tr key={label} className="border-t border-white/15"><th scope="row" className="p-4 align-top">{label}</th><td className="p-4 align-top text-gray-300">{first}</td><td className="p-4 align-top text-gray-300">{second}</td></tr>)}</tbody></table></div></section>
      <section className="grid items-center gap-8 py-12 md:grid-cols-2"><figure><div className="relative aspect-[4/3] overflow-hidden rounded-2xl"><Image src={guide.example.image} alt={guide.example.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" /></div><figcaption className="mt-3 text-sm text-gray-400">{guide.example.location}</figcaption></figure><div><h2 className="font-orbitron text-2xl font-bold">{guide.example.title}</h2><p className="mt-5 leading-8 text-gray-300">{guide.example.body}</p><Link href={guide.example.href} className="mt-4 inline-flex min-h-11 items-center underline underline-offset-4">Explore the production →</Link></div></section>
      <section id="event-brief" className="scroll-mt-28 rounded-3xl border border-white/15 bg-white/5 p-7 sm:p-10"><h2 className="font-orbitron text-2xl font-bold">{guide.brief.title}</h2><ul className="mt-6 list-disc space-y-3 pl-5 leading-7 text-gray-300">{guide.brief.items.map(item => <li key={item}>{item}</li>)}</ul><Link href={href} className={`${button} mt-7`}>Request a {guide.name} Proposal</Link></section>
      <section className="max-w-3xl py-12"><h2 className="font-orbitron text-2xl font-bold">{guide.name} planning questions</h2><div className="mt-6 space-y-4">{guide.faqs.map(([question, answer]) => <details key={question} className="rounded-xl border border-white/15 p-5"><summary className="cursor-pointer text-lg font-semibold">{question}</summary><p className="mt-4 leading-7 text-gray-300">{answer}</p></details>)}</div></section>
      <section className="border-t border-white/15 pt-8"><h2 className="text-xl font-bold">Continue planning your show</h2><div className="mt-4 flex flex-wrap gap-x-6"><Link href="/las-vegas-drone-show-cost" className="inline-flex min-h-11 items-center underline underline-offset-4">Show pricing</Link><Link href="/see-our-shows" className="inline-flex min-h-11 items-center underline underline-offset-4">Production portfolio</Link><Link href="/drone-shows-vs-fireworks" className="inline-flex min-h-11 items-center underline underline-offset-4">Drones vs fireworks</Link></div><p className="mt-5 text-gray-300">Prefer email? <a href={`mailto:keith@vegasdrones.com?subject=${encodeURIComponent(guide.name + " drone show inquiry")}`} className="text-white underline">keith@vegasdrones.com</a></p></section>
    </div>
  </main>;
}
