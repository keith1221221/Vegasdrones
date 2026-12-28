import type { Metadata } from "next";
import Link from "next/link";
import { homepageShowcaseClips } from "@/lib/showcaseMedia";

const url = "https://www.vegasdrones.com/drone-show-entertainment";
const title = "Drone Show Entertainment Ideas for Las Vegas Events | Vegas Drones";
const description = "Compare a product reveal, a resort countdown, a wedding surprise and a festival finale. Watch show clips and plan the cues for your Las Vegas event.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, url, images: ["/st-patricks-day-drone-show-clover.jpg"] },
};

const ideas = [
  {
    title: "Open with a product reveal",
    scene: "A line traces the outline of the product. The audience gets a beat to guess what it is before the name appears and the lights come up on the real thing.",
    cue: "Have the presenter finish the introduction before the first line appears. Save the feature list for the stage.",
    href: "/drone-advertising", link: "Plan a brand reveal",
  },
  {
    title: "Bring the crowd together for a countdown",
    scene: "A pair of dice rolls into the resort’s anniversary number. The last digit starts a countdown that ends on the property’s original marquee.",
    cue: "Give the host time to move guests from dinner to the viewing area. Choose one person to call the countdown with the production team.",
    href: "/casino-resort-drone-shows", link: "Explore resort programs",
  },
  {
    title: "Surprise the couple after the toast",
    scene: "Two stars travel across the sky and meet above a skyline from the couple’s first trip. The skyline gives way to their initials and wedding date.",
    cue: "Let the photographer know where the couple will stand. Frame the shot from that spot before the guests arrive.",
    href: "/weddings", link: "Explore wedding shows",
  },
  {
    title: "Close a festival with a local landmark",
    scene: "Start with a shape the whole crowd recognizes, like the outline of a local mountain. Turn it into a burst of color that resolves into the festival emblem.",
    cue: "Ask the band to leave room after its last song for the handoff. Time the closing image to the last sustained note of the show soundtrack.",
    href: "/drone-shows-vs-fireworks", link: "Compare finale options",
  },
];

export default function EntertainmentGuide() {
  return (
    <article className="bg-black font-poppins text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "ItemList", url,
        name: "Drone show entertainment ideas",
        itemListElement: ideas.map((idea, i) => ({
          "@type": "ListItem", position: i + 1, name: idea.title, url: url + "#idea-" + (i + 1),
        })),
      }) }} />
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-24 sm:px-8 sm:pt-32">
        <header className="grid items-center gap-9 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ff8585]">Las Vegas event planning</p>
            <h1 className="mt-5 font-orbitron text-4xl font-bold leading-tight sm:text-5xl">Drone show entertainment ideas</h1>
            <p className="mt-6 text-lg leading-8 text-gray-200">When should guests look up? A drone show can introduce a product, bring a crowd into a countdown or close the night. Start with the moment you want people to remember, then work backward to the first cue.</p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <a className="rounded-full bg-[#ff6262] px-6 py-3 font-semibold text-black hover:bg-red-300" href="#ideas">Compare four ideas</a>
              <Link className="underline underline-offset-4" href="/contact">Get a quote</Link>
            </div>
          </div>
          <figure>
            <video className="aspect-video w-full rounded-2xl bg-neutral-950 object-contain" controls playsInline preload="none" poster={homepageShowcaseClips[0].poster} aria-label="Holiday finale show clip" src={homepageShowcaseClips[0].src} />
            <figcaption className="mt-3 flex flex-wrap justify-between gap-3 text-sm text-gray-300">
              Holiday finale sequence
              <Link href="/see-our-shows" className="underline underline-offset-4">More show footage</Link>
            </figcaption>
          </figure>
        </header>
        <section id="ideas" className="mt-20 scroll-mt-32">
          <h2 className="font-orbitron text-2xl font-bold sm:text-3xl">Where does the show fit in your evening?</h2>
          <p className="mt-3 text-gray-300">Four sample sequences you can adapt to your event.</p>
          <div className="mt-7 grid gap-5 md:grid-cols-2">
            {ideas.map((idea, i) => (
              <section key={idea.href} id={`idea-${i + 1}`} className="flex scroll-mt-32 flex-col rounded-2xl border border-white/15 bg-white/5 p-6 sm:p-8">
                <span className="font-orbitron text-sm text-[#ff8585]">0{i + 1}</span>
                <h3 className="mb-3 mt-4 text-2xl font-semibold">{idea.title}</h3>
                <p className="leading-7 text-gray-200">{idea.scene}</p>
                <p className="my-6 border-l-2 border-red-400 pl-4 text-sm leading-6 text-gray-300">{idea.cue}</p>
                <Link className="mt-auto self-start font-semibold text-[#ff8585] hover:underline" href={idea.href}>{idea.link} →</Link>
              </section>
            ))}
          </div>
        </section>
        <section className="mt-16 grid gap-8 rounded-3xl bg-gradient-to-br from-red-950/60 to-neutral-950 p-7 sm:p-10 md:grid-cols-2">
          <div>
            <h2 className="font-orbitron text-2xl font-bold">What should you send for a quote?</h2>
            <p className="mt-4 leading-7 text-gray-200">Include the venue address, date, preferred time, guest count and a photo from the audience’s point of view. Share your budget range and the one image guests should remember.</p>
            <Link className="mt-6 inline-block underline underline-offset-4" href="/las-vegas-drone-show-cost">See what affects the price</Link>
          </div>
          <div className="rounded-2xl bg-black/50 p-6">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-[#ff8585]">Sample event brief</h3>
            <p className="my-4 leading-7">“Our 400 guests will watch from the east terrace after dinner. We want to reveal the new car in the sky just before it rolls onto the stage. Can you check the sightlines and quote two versions of the reveal?”</p>
            <Link className="inline-block rounded-full bg-white px-5 py-3 font-semibold text-black hover:bg-red-100" href="/contact">Send your brief</Link>
          </div>
        </section>
      </div>
    </article>
  );
}
