import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const url = "https://www.vegasdrones.com/product-launch-drone-shows";
const title = "Product Launch Drone Shows in Las Vegas | Vegas Drones";
const description = "Plan an outdoor product reveal for CES week or a Las Vegas brand event. Explore a sample storyboard, stage cues, filming needs and what to send for a quote.";
const photo = "/the-boys/the-boys-logo.jpg";

export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, url, images: [{ url: photo, width: 1920, height: 1280 }] },
};

const scenes = [
  {
    title: "Start with a clue",
    sky: "Two arcs of light appear in the dark. They turn slowly until the audience recognizes a pair of wheels.",
    cue: "The presenter asks what the next ride will look like, then steps out of the spotlight.",
  },
  {
    title: "Reveal the shape",
    sky: "A line joins the wheels and traces the distinctive frame of the new electric bike. The outline holds for photos.",
    cue: "The camera stays wide so viewers can see the whole frame. The bike on stage stays covered.",
  },
  {
    title: "Hand off to the stage",
    sky: "The frame dissolves into the model name. The lettering holds as the stage lights come up.",
    cue: "The host unveils the bike and invites guests to the demo area. The camera cuts to the first close-up.",
  },
];

const checklist = [
  ["Venue and sightlines", "Send the event date, address, audience size and a photo from the viewing area. Mark the stage and potential launch space on a map so we can review the site and airspace."],
  ["Artwork and confidentiality", "Identify the one feature that makes the product recognizable. If it is under embargo, share a general description first. Agree on file access, preview approvals and the earliest public reveal before sharing confidential artwork."],
  ["Cameras and sound", "Tell us where the press cameras will stand and whether you need a vertical edit. Ask for a preview at both crops. Assign one person to call the music, stage lighting and presenter cues."],
  ["Backup reveal", "Prepare a stage-only version with a screen animation. Decide who can switch to that version and how the host will introduce it if weather or site conditions prevent flight."],
];

export default function ProductLaunch() {
  return (
    <article className="bg-black font-poppins text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "Service", url,
        name: "Product launch drone shows", description, areaServed: "Las Vegas, Nevada",
        provider: { "@type": "Organization", name: "Vegas Drones", url: "https://www.vegasdrones.com" },
      }) }} />
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-24 sm:px-8 sm:pt-32">
        <header className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ff8585]">Las Vegas • Brand events</p>
            <h1 className="mt-5 font-orbitron text-4xl font-bold leading-tight sm:text-5xl">Product launch drone shows</h1>
            <p className="mt-6 text-lg leading-8 text-gray-200">Give the audience a clue in the sky before they see the product on stage. Vegas Drones designs aerial reveals around the shape of your product, your presenter’s timing and the shot you want the press to capture.</p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link className="rounded-full bg-[#ff7070] px-6 py-3 font-bold text-black hover:bg-red-200" href="/contact">Request a launch quote</Link>
              <a className="underline underline-offset-4" href="#storyboard">See a sample reveal</a>
            </div>
          </div>
          <figure>
            <Image src={photo} width={1920} height={1280} priority sizes="(min-width: 1024px) 540px, 100vw" alt="Drones forming the title of The Boys in the night sky" className="w-full rounded-2xl" />
            <figcaption className="mt-3 text-sm leading-6 text-gray-300">
              A title reveal from our <Link className="text-white underline underline-offset-4" href="/blog/amazon-prime-the-boys-drone-show">1,500-drone Amazon Prime show</Link>.
            </figcaption>
          </figure>
        </header>

        <section id="storyboard" className="mt-20 scroll-mt-32">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#ff8585]">Sample storyboard</p>
          <h2 className="font-orbitron text-2xl font-bold sm:text-3xl">An electric bike debut during CES week</h2>
          <p className="mt-4 max-w-3xl leading-7 text-gray-300">Imagine an outdoor reception after the exhibit hall closes. The guests face the stage with a clear view of the sky behind it. Here’s how the reveal could unfold.</p>
          <ol className="mt-7 grid gap-5 md:grid-cols-3">
            {scenes.map(({title, sky, cue}, i) => (
              <li key={title} className="rounded-2xl border border-white/15 bg-white/5 p-6">
                <span className="font-orbitron text-sm text-[#ff8585]">0{i + 1}</span>
                <h3 className="my-4 text-xl font-semibold">{title}</h3>
                <p className="leading-7 text-gray-200">{sky}</p>
                <p className="mt-5 border-t border-white/15 pt-4 text-sm leading-6 text-gray-300"><strong className="text-white">Stage cue. </strong>{cue}</p>
              </li>
            ))}
          </ol>
          <Link href="/conventions-trade-shows" className="mt-6 inline-block text-[#ff8585] underline underline-offset-4">Explore convention and trade show production</Link>
        </section>

        <section className="mt-20 grid gap-8 md:grid-cols-3">
          <h2 className="font-orbitron text-2xl font-bold">What goes into a launch brief?</h2>
          <dl className="space-y-6 md:col-span-2">
            {checklist.map(([label, text]) => (
              <div key={label} className="border-t border-white/20 pt-5">
                <dt className="text-lg font-semibold">{label}</dt>
                <dd className="mt-2 leading-7 text-gray-300">{text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-16 rounded-3xl border border-red-400/30 bg-red-950/30 p-7 sm:p-10">
          <h2 className="font-orbitron text-2xl font-bold">Price the reveal two ways</h2>
          <p className="my-5 max-w-3xl leading-7 text-gray-200">Ask for a simple silhouette and name reveal alongside a version that animates a product feature. Compare both from the same viewing angle. Request separate estimates for creative work, flight production and filming.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link className="rounded-full bg-white px-5 py-3 font-bold text-black hover:bg-red-100" href="/contact">Discuss your launch</Link>
            <Link className="underline underline-offset-4" href="/las-vegas-drone-show-cost">Pricing guide</Link>
            <Link className="underline underline-offset-4" href="/corporate-experiential-marketing#planner">Build a campaign brief</Link>
          </div>
        </section>
      </div>
    </article>
  );
}
