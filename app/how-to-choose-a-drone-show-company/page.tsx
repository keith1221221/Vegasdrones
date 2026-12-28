import PriceMatch from "@/components/PriceMatch";
import type { Metadata } from "next";
import Link from "next/link";

const url = "https://www.vegasdrones.com/how-to-choose-a-drone-show-company";
const title = "How to Choose a Drone Show Company | Vegas Drones";
const description = "Compare three drone show proposals with a free CSV worksheet. Check past work, site plans, animation scope, weather terms and the full cost of each bid.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, url },
};

const checks = [
  {
    question: "Can we see a full show filmed from the crowd?",
    evidence: "Ask for an uninterrupted recording from an event with a similar audience and viewing distance. Look for readable lettering and watch how long it takes to move between formations.",
    follow: "Which parts of this example would be included in our quote?",
  },
  {
    question: "Where will guests stand and what will they see?",
    evidence: "Request a marked venue map showing the proposed launch area, audience locations, access points and any spaces the venue would need to close. Ask for a view from the least favorable seating section.",
    follow: "What still needs to be checked before you can confirm the site?",
  },
  {
    question: "Who will actually operate the show?",
    evidence: "Ask for the flight operator’s name, the on-site lead and a list of subcontractors. Request insurance documentation for the venue to review, plus a written list of approvals, owners and deadlines.",
    follow: "Who will update us if an approval is delayed?",
  },
  {
    question: "How much of the animation is custom?",
    evidence: "Compare storyboards for the same key image. Count original scenes, preview rounds and included revisions. Ask how many minutes guests will see in the sky and how much of that time is spent on transitions.",
    follow: "Can we preview the most detailed scene at the proposed drone count?",
  },
  {
    question: "What happens if the show cannot fly?",
    evidence: "Request written terms for a delay, cancellation and rescheduled performance. Identify the decision maker, the latest decision time and how the crew will communicate with the stage manager.",
    follow: "What would we owe if the crew arrived but the show was canceled?",
  },
  {
    question: "What will the venue have to supply or pay for?",
    evidence: "Ask for an itemized quote including travel, staffing, equipment, sound, filming and taxes. Mark each line as included, extra, venue-provided or unknown. Check who can use the footage afterward.",
    follow: "Which costs are estimates and when will you confirm them?",
  },
];

function comparisonSheet() {
  const rows = [
    ["Comparison item", "Vendor A", "Vendor B", "Vendor C", "Evidence or follow-up"],
    ...["Company and contact", "Date and venue", "Quote expiration", "Show length", "Drone count"].map(label => [label]),
    ...checks.map(({ question, follow }) => [question, "", "", "", follow]),
    ...["Base quote", "Travel and lodging", "Creative extras", "Venue staffing and barriers", "Audio and filming", "Other fees and taxes", "Total for agreed scope", "Outstanding questions", "Next decision date"].map(label => [label]),
  ];
  return rows.map(row => Array.from({ length: 5 }, (_, i) =>
    '"' + (row[i] ?? "").replace(/"/g, '""') + '"'
  ).join(",")).join("\r\n");
}

export default function BuyerGuide() {
  return (
    <article className="bg-black font-poppins text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "Article", headline: title, description,
        mainEntityOfPage: url, author: { "@type": "Organization", name: "Vegas Drones", url: "https://www.vegasdrones.com" },
      }) }} />
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-24 sm:px-8 sm:pt-32">
        <header className="grid items-center gap-9 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ff9090]">Vegas Drones • Buyer’s guide</p>
            <h1 className="mt-5 font-orbitron text-3xl font-bold leading-tight sm:text-5xl">How to choose a drone show company</h1>
            <p className="mt-6 text-lg leading-8 text-gray-200">Give every bidder the same event brief. Compare a full show filmed from the audience, a plan for your venue and the total cost of delivering your most important scene. Get the weather terms in writing before you commit.</p>
            <a href="#questions" className="mt-6 inline-block font-semibold text-[#ff9090] underline underline-offset-4">Jump to six questions for bidders ↓</a>
          </div>
          <aside className="rounded-3xl border border-red-400/30 bg-gradient-to-br from-red-950/70 to-neutral-950 p-7 sm:p-9">
            <h2 className="font-orbitron text-2xl font-bold">Compare three proposals</h2>
            <p className="my-5 leading-7 text-gray-200">Record each company’s answers, extra charges and open questions side by side. Enter zero only for confirmed no-cost items. Leave unknown amounts marked as pending.</p>
            <a className="inline-block rounded-full bg-white px-5 py-3 font-semibold text-black hover:bg-red-100" download="drone-show-vendor-comparison.csv" href={"data:text/csv;charset=utf-8," + encodeURIComponent("\ufeff" + comparisonSheet())}>Download worksheet (CSV)</a>
            <p className="mt-4 text-sm text-gray-300">Use with Excel, Numbers or Google Sheets. Fill in totals manually.</p>
          </aside>
        </header>

        <section className="mt-16 border-y border-white/15 py-9">
          <h2 className="font-orbitron text-2xl font-bold">Start with one brief</h2>
          <p className="mt-4 max-w-3xl leading-7 text-gray-300">Share your event date, venue map, audience size, preferred show time and budget range. Describe the image guests should remember. Here’s a sample request you can adapt.</p>
          <blockquote className="mt-6 max-w-3xl border-l-2 border-red-400 pl-5 text-lg leading-8">“Our 600 guests will watch from the pool deck. We want our anniversary logo visible from both ends of the terrace. Please quote a version with the full logo and one with just the emblem. Include a preview from each viewing area and list anything the hotel must provide.”</blockquote>
        </section>

        <section id="questions" className="mt-16 scroll-mt-32">
          <h2 className="font-orbitron text-2xl font-bold sm:text-3xl">Six questions to ask before booking</h2>
          <ol className="mt-8 grid gap-5 md:grid-cols-2">
            {checks.map(({ question, evidence, follow }, i) => (
              <li key={question} className="flex flex-col rounded-2xl border border-white/15 bg-white/5 p-6 sm:p-7">
                <span className="font-orbitron text-sm text-[#ff9090]">0{i + 1}</span>
                <h3 className="my-4 text-xl font-semibold">{question}</h3>
                <p className="mb-6 leading-7 text-gray-200">{evidence}</p>
                <p className="mt-auto border-t border-white/15 pt-4 text-sm leading-6 text-gray-300"><strong className="text-white">Follow up</strong> — {follow}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-16">
          <h2 className="font-orbitron text-2xl font-bold">Which bid costs less?</h2>
          <p className="my-4 max-w-3xl leading-7 text-gray-300">These fictional bids cover the same show. The first company lists travel and barriers separately. The second includes them in its base price.</p>
          <table className="w-full text-left text-sm tabular-nums sm:text-base">
            <caption className="sr-only">Illustrative show costs in US dollars</caption>
            <thead><tr className="border-b border-white/30"><th scope="col" className="py-4">Cost</th><th scope="col" className="text-right">Bid A</th><th scope="col" className="text-right">Bid B</th></tr></thead>
            <tbody>
              {[["Base quote", "$12,000", "$13,500"], ["Travel", "$1,200", "Included"], ["Barriers", "$800", "Included"]].map(([cost,a,b]) => (
                <tr key={cost} className="border-b border-white/15"><th scope="row" className="py-4 font-normal">{cost}</th><td className="text-right">{a}</td><td className="text-right">{b}</td></tr>
              ))}
            </tbody>
            <tfoot><tr className="font-bold text-[#ff9090]"><th scope="row" className="py-4">Total</th><td className="text-right">$14,000</td><td className="text-right">$13,500</td></tr></tfoot>
          </table>
          <p className="mt-4 leading-7 text-gray-200">Bid B costs $500 less. Before choosing it, compare the cancellation terms and confirm that the quoted design fits your venue. If either answer is missing, ask for a revised proposal.</p>
          <div className="mt-6 flex flex-wrap gap-5 underline underline-offset-4">
            <Link href="/las-vegas-drone-show-cost">Pricing factors</Link>
            <Link href="/see-our-shows">Show footage</Link>
            <Link href="/best-drone-show-company-las-vegas">Choosing a Las Vegas operator</Link>
          </div>
        </section>
        <PriceMatch />

        <section className="mt-16 rounded-3xl border border-white/15 bg-white/5 p-7">
          <h2 className="font-orbitron text-2xl font-bold">Want a proposal to compare?</h2>
          <p className="my-5 text-gray-200">Send Vegas Drones the same brief you’re sharing with other bidders.</p>
          <Link href="/contact" className="inline-block rounded-full bg-white px-6 py-3 font-semibold text-black hover:bg-red-100">Request a quote</Link>
        </section>
      </div>
    </article>
  );
}
