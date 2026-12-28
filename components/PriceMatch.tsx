import Link from "next/link";

export default function PriceBeatGuarantee({ contact = false }: { contact?: boolean }) {
  return (
    <aside id="price-beat" aria-label="Las Vegas Price Beat Guarantee"
      className="relative mx-auto my-6 w-full max-w-3xl scroll-mt-32 rounded-2xl border border-red-400/40 bg-gradient-to-br from-red-950/60 to-neutral-950 px-5 py-6 text-center sm:px-8">
      <span id="price-match" aria-hidden="true" className="absolute left-0 top-0 scroll-mt-32" />
      <h2 className="font-orbitron text-xl font-bold text-white sm:text-2xl">Las Vegas Price Beat Guarantee</h2>
      <p className="mx-auto mt-3 max-w-xl text-lg leading-7 text-gray-100">
        We’ll beat any qualifying written proposal for a Las Vegas area drone show by <strong className="text-[#ff9696]">5%</strong>.
      </p>
      <p className="mt-2 text-sm text-gray-200">For example, if your qualifying quote is $10,000, our price is $9,500.</p>
      <div className="mx-auto mt-5 max-w-xl border-t border-white/15 pt-4 text-left text-sm leading-6 text-gray-200">
        <h3 className="font-semibold text-white">What qualifies?</h3>
        <ul className="mt-1 list-disc space-y-1 pl-5">
          <li>A written proposal from an insured drone show provider for the same event date and location.</li>
          <li>The same drone count and comparable show duration, animation complexity and production requirements.</li>
          <li>A total price that includes all production and travel costs for the same scope.</li>
        </ul>
        <p className="mt-3">Subject to availability and operational feasibility. Cannot be combined with other discounts.</p>
      </div>
      {contact ? (
        <div className="mt-5">
          <p className="mb-2 text-sm leading-6 text-gray-200">Email your proposal as an attachment or paste it into the message field below. Include your event date and venue.</p>
          <a className="break-words font-semibold text-[#ff9696] underline underline-offset-4" href="mailto:keith@vegasdrones.com?subject=Beat%20My%20Quote%20-%20Las%20Vegas%205%25%20Price%20Beat%20Guarantee">keith@vegasdrones.com</a>
        </div>
      ) : (
        <Link href="/contact#price-beat" className="mt-5 inline-block rounded-full bg-white px-6 py-3 font-bold text-black hover:bg-red-100">Beat My Quote</Link>
      )}
    </aside>
  );
}
