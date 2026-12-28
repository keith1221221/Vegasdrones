"use client";

import { useState } from "react";

const goals = [
  {
    name: "Book demos",
    concept: "Turn a reception into tomorrow’s booth visits",
    show: "Trace the product silhouette above the reception. End with the booth number as the host invites guests to a hands-on demo the next morning.",
    action: "Give guests a booking link on table cards. Reserve demo slots for the reception and assign someone to welcome those guests at the booth.",
    measure: "Count completed demos from the reception link. Keep bookings and no-shows separate.",
  },
  {
    name: "Introduce a brand",
    concept: "Give guests one image to remember",
    show: "Start with a familiar problem your product solves. For a travel brand, a tangled route could straighten into a direct flight path and then draw the company emblem.",
    action: "Use the same emblem on the stage and in the recap. Give the photographer a preview of the transition and a clear view of both stage and sky.",
    measure: "Ask a short, unprompted question after the event about which brand guests remember. Report the response count alongside the percentage.",
  },
  {
    name: "Connect guests",
    concept: "Let a crowd vote shape the finale",
    show: "Prepare two possible endings with the production team. Invite attendees to vote at check-in and confirm the selected version before the agreed cutoff.",
    action: "Use the vote as a conversation starter at hosted tables. Agree on a default ending in advance and have the host announce the result.",
    measure: "Compare unique voters with checked-in guests. Ask attendees afterward whether they met someone they want to follow up with.",
  },
];

export default function Planner() {
  const [index, select] = useState(0);
  const [status, setStatus] = useState("");
  const goal = goals[index];
  const rows = [["In the sky", goal.show], ["On the ground", goal.action], ["After the event", goal.measure]];
  const brief = [goal.name, goal.concept, ...rows.map(([heading, text]) => heading + "\n" + text),
    "Date and venue — ___\nGuest count and viewing area — ___\nBudget range — ___\nCreative approval contact — ___"].join("\n\n");

  return (
    <section id="planner" className="mt-16 scroll-mt-32 rounded-3xl border border-white/15 bg-neutral-950 p-5 sm:p-9">
      <h2 className="font-orbitron text-2xl font-bold">What should guests do next?</h2>
      <p className="mt-3 text-gray-300">Choose a goal to build a sample campaign brief.</p>
      <div role="group" aria-label="Campaign goal" className="my-6 flex flex-wrap gap-3">
        {goals.map(({name}, i) => (
          <button type="button" key={name} aria-pressed={index === i} onClick={() => { select(i); setStatus(""); }}
            className="rounded-full border border-white/30 px-5 py-3 font-semibold hover:border-white aria-pressed:bg-white aria-pressed:text-black">
            {name}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <h3 className="mt-8 text-xl font-semibold">{goal.concept}</h3>
        <dl className="mt-5 grid gap-6 md:grid-cols-3">
          {rows.map(([heading, text]) => (
            <div key={heading} className="border-t border-white/20 pt-4">
              <dt className="font-bold text-[#ff8585]">{heading}</dt>
              <dd className="mt-2 leading-7 text-gray-200">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
      <button type="button" className="mt-7 rounded-full bg-[#ff7070] px-5 py-3 font-bold text-black hover:bg-red-200"
        onClick={async () => {
          try { await navigator.clipboard.writeText(brief); setStatus("Copied"); }
          catch { setStatus("Select and copy the brief below."); }
        }}>Copy sample brief</button>
      <span className="ml-3 text-sm" role="status">{status}</span>
      {status && status !== "Copied" && <textarea className="mt-4 h-56 w-full rounded-lg p-4 text-black" aria-label="Campaign brief" readOnly onFocus={e => e.currentTarget.select()} value={brief} />}
    </section>
  );
}
