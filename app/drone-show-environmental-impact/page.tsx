import type { Metadata } from "next";
import Link from "next/link";

const title = "Environmental Impact of Drone Shows vs. Fireworks | Vegas Drones";
const description = "Compare smoke, noise, wildlife disturbance, battery use and cleanup. A practical guide to choosing an outdoor show for a Las Vegas resort or community event.";
const url = "https://www.vegasdrones.com/drone-show-environmental-impact";
const sources = [
  ["Seidel and Birnbaum, 2015 · July Fourth air quality study (PDF)", "https://www.arl.noaa.gov/wp_arl/wp-content/uploads/documents/JournalPDFs/Seidel%26BirnbaumAE2015.pdf"],
  ["NASA · Research on drone rotor noise", "https://ntrs.nasa.gov/citations/20240015223"],
  ["USGS · Waterfowl responses to aerial surveys", "https://www.usgs.gov/publications/nonbreeding-waterfowl-behavioral-response-crewed-and-uncrewed-aerial-surveys"],
  ["EPA · Lithium-ion battery use and recycling", "https://www.epa.gov/recycle/frequent-questions-lithium-ion-batteries"],
];
export const metadata: Metadata = {
  title, description, alternates: { canonical: url }, openGraph: { title, description, url },
};

const questions = [
  ["Smoke", "Does the program include fireworks, stage pyrotechnics or smoke effects? Ask for an LED-only option if avoiding combustion smoke is the priority."],
  ["Sound", "Where will the speakers face? Ask for a sound check at the nearest guest rooms or residential boundary, including the loudest part of the soundtrack."],
  ["Wildlife", "Who will check for nesting sites, roosts or sensitive habitat near the venue? Ask what would change if a concern comes up before the show."],
  ["Energy", "How far will equipment travel, how will batteries charge and will the crew need a generator? Request the same details for rehearsals and repeat performances."],
  ["Cleanup", "Who accounts for equipment and inspects the grounds after the event? Ask how the crew handles missing parts, retired batteries and any pyrotechnic debris."],
];

export default function EnvironmentalImpact() {
  return (
    <article className="bg-black font-poppins text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "Article", headline: title, description,
        mainEntityOfPage: url, author: { "@type": "Organization", name: "Vegas Drones", url: "https://www.vegasdrones.com" },
        citation: sources.map(([, link]) => link),
      }) }} />
      <div className="mx-auto max-w-5xl px-5 pb-20 pt-24 sm:px-8 sm:pt-32">
        <header className="max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ff8585]">Vegas Drones • Event planning guide</p>
          <h1 className="mt-5 font-orbitron text-3xl font-bold leading-tight sm:text-5xl">Are drone shows better for the environment than fireworks?</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-200">For local smoke and shell debris, yes. An LED-only drone show creates its pictures with lights, so there are no fireworks to burn or spent shells to collect. The full environmental comparison also depends on sound, wildlife, travel, electricity and battery use.</p>
          <a className="mt-6 inline-block font-semibold text-[#ff9090] underline underline-offset-4" href="#checklist">Jump to the five questions for vendors ↓</a>
        </header>

        <section className="my-14 grid items-center gap-7 rounded-3xl border border-red-400/30 bg-gradient-to-br from-red-950/60 to-neutral-950 p-6 sm:p-10 md:grid-cols-3">
          <div>
            <span className="block font-orbitron text-5xl font-bold text-[#ff8585]">42%</span>
            <p className="mt-3 font-semibold">higher average fine particle levels over July Fourth</p>
          </div>
          <div className="space-y-4 leading-7 text-gray-200 md:col-span-2">
            <h2 className="text-xl font-semibold text-white">What did researchers measure?</h2>
            <p>A <a className="underline" href={sources[0][1]}>study of 315 U.S. monitoring sites</a> found that average concentrations of fine particles (PM2.5) were 42% higher in the 24 hours starting at 8 p.m. on July 4 than on comparison days.</p>
            <p>The study measured outdoor air during a holiday. It cannot tell a Las Vegas venue how much air quality would change if it replaced one fireworks display with drones.</p>
          </div>
        </section>

        <div className="grid gap-10 md:grid-cols-2">
          <section>
            <h2 className="font-orbitron text-xl font-bold">What will neighbors hear?</h2>
            <p className="mt-4 leading-7 text-gray-300">An LED-only display avoids explosive bangs. Guests may still hear the aircraft and amplified music. <a href={sources[1][1]} className="underline">NASA research</a> describes how spinning rotors interact with the aircraft body to produce noise.</p>
            <p className="mt-4 leading-7 text-gray-300">For a resort courtyard, compare what a guest hears on the terrace with what reaches nearby rooms. Tell residents and pet owners when the show starts and whether music or fireworks are part of it.</p>
          </section>
          <section>
            <h2 className="font-orbitron text-xl font-bold">What about birds and wildlife?</h2>
            <p className="mt-4 leading-7 text-gray-300">A <a href={sources[2][1]} className="underline">Missouri waterfowl study</a> found little overall change in behavior during drone surveys, though birds spent more time flying at one tested altitude. The researchers studied survey flights, which differ from a large illuminated fleet at night.</p>
            <p className="mt-4 leading-7 text-gray-300">At a lakeside venue, ask the land manager about seasonal habitat concerns before choosing a date and viewing area. Avoid promising a disturbance-free show.</p>
          </section>
          <section>
            <h2 className="font-orbitron text-xl font-bold">How do batteries affect the footprint?</h2>
            <p className="mt-4 leading-7 text-gray-300">The <a href={sources[3][1]} className="underline">EPA explains</a> that mining and processing battery materials takes energy. Ask how the operator tracks battery life and routes retired packs to appropriate recyclers.</p>
            <p className="mt-4 leading-7 text-gray-300">For a carbon comparison, request travel distances, fuel use and charging records for both proposals. A smoke-free finale alone cannot establish a carbon savings figure.</p>
          </section>
          <section>
            <h2 className="font-orbitron text-xl font-bold">What changes with a hybrid show?</h2>
            <p className="mt-4 leading-7 text-gray-300">A drone sequence followed by fireworks still introduces smoke, noise and debris. If a venue wants the visual effect of a burst without pyrotechnics, ask to preview an expanding ring of LEDs that fades into smaller points of light.</p>
            <Link className="mt-5 inline-block text-[#ff9090] underline underline-offset-4" href="/drone-shows-vs-fireworks">Compare costs and show formats</Link>
          </section>
        </div>

        <section id="checklist" className="mt-16 scroll-mt-32 rounded-3xl border border-white/15 bg-white/5 p-6 sm:p-10">
          <h2 className="font-orbitron text-2xl font-bold">Five questions for your vendors</h2>
          <p className="my-5 text-gray-300">Give each bidder the same date, venue map, show length and audience location.</p>
          <dl>
            {questions.map(([label, text]) => (
              <div key={label} className="grid gap-2 border-t border-white/15 py-5 sm:grid-cols-4">
                <dt className="font-bold text-[#ff9090]">{label}</dt>
                <dd className="leading-7 text-gray-200 sm:col-span-3">{text}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-4 flex flex-wrap items-center gap-6">
            <Link className="rounded-full bg-white px-5 py-3 font-bold text-black hover:bg-red-100" href="/contact">Request an LED-only proposal</Link>
            <Link className="underline underline-offset-4" href="/july-4th-drone-shows">Explore July Fourth shows</Link>
          </div>
        </section>
        <section className="mt-12">
          <h2 className="text-xl font-bold">Research and references</h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-gray-300">
            {sources.map(([name, link]) => <li key={link}><a className="underline underline-offset-4" href={link}>{name}</a></li>)}
          </ul>
        </section>
      </div>
    </article>
  );
}
