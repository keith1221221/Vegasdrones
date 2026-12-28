import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Planner from "./Planner";

const title = "Experiential Marketing With Drone Shows in Las Vegas | Vegas Drones";
const description = "Plan a Las Vegas brand activation with a drone show. Explore a Prime Video case study and build a sample brief for demo bookings, brand recall or networking.";
const url = "https://www.vegasdrones.com/corporate-experiential-marketing";
const photo = "/the-boys/series-finale-prime.jpg";

export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, url, images: [photo] },
};

export default function Marketing() {
  return (
    <article className="bg-black font-poppins text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "WebPage", name: title, description, url,
        image: new URL(photo, url).href, publisher: { "@type": "Organization", name: "Vegas Drones", url: "https://www.vegasdrones.com" },
      }) }} />
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-24 sm:px-8 sm:pt-32">
        <header className="grid items-center gap-9 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ff8585]">Las Vegas • Corporate events</p>
            <h1 className="mt-5 font-orbitron text-3xl font-bold leading-tight sm:text-5xl">Experiential marketing with drone shows</h1>
            <p className="mt-6 text-lg leading-8 text-gray-200">A convention guest watches your product take shape in the sky. The next morning, they try it at your booth. Plan both moments together so guests know exactly where to go after the show.</p>
            <a className="mt-7 inline-block rounded-full bg-white px-6 py-3 font-bold text-black hover:bg-red-100" href="#planner">Build a sample brief</a>
          </div>
          <figure>
            <Image src={photo} alt="Drones spell out Series Finale May 20 above the Prime logo" width={1920} height={1280} priority sizes="(min-width: 1024px) 540px, 100vw" className="w-full rounded-2xl" />
            <figcaption className="mt-4 text-sm leading-6 text-gray-300">
              One message, one date. See how a 1,500-drone show announced the finale of{" "}
              <Link href="/blog/amazon-prime-the-boys-drone-show" className="text-white underline underline-offset-4">The Boys for Amazon Prime</Link>.
            </figcaption>
          </figure>
        </header>
        <Planner />
        <section className="mt-16 grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="font-orbitron text-2xl font-bold">Before the pitch</h2>
            <p className="mt-4 leading-7 text-gray-300">Ask the venue for a map and a photo from guest eye level. Mark the stage, guest areas and potential launch space. Have the site and timing reviewed before you promise a view from a specific terrace.</p>
            <Link href="/product-launch-drone-shows" className="mt-4 block underline underline-offset-4">See a product launch storyboard</Link>
            <Link href="/conventions-trade-shows" className="mt-4 inline-block underline underline-offset-4">Plan a convention show</Link>
          </div>
          <div>
            <h2 className="font-orbitron text-2xl font-bold">Before the quote</h2>
            <p className="mt-4 leading-7 text-gray-300">Choose the one image the audience should remember. Include your logo files, approval deadline and any recording needs. Ask for separate estimates for animation, flight production, filming and editing.</p>
            <Link href="/drone-advertising" className="mt-4 inline-block underline underline-offset-4">Compare campaign costs and results</Link>
          </div>
        </section>
        <footer className="mt-14 rounded-3xl border border-red-400/30 bg-red-950/30 p-8">
          <h2 className="font-orbitron text-2xl font-bold">Bring us your campaign brief</h2>
          <p className="my-5 leading-7 text-gray-200">Share your goal, event date, venue, audience size and budget range. Include the moment you want guests to remember.</p>
          <Link className="inline-block rounded-full bg-white px-5 py-3 font-bold text-black hover:bg-red-100" href="/contact">Request a proposal</Link>
        </footer>
      </div>
    </article>
  );
}
