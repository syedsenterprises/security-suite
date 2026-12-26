import Link from "next/link";
import { EmergencyStrip } from "@/components/EmergencyStrip";
import { PlanCard } from "@/components/PlanCard";
import { buildMetadata } from "@/lib/metadata";
import { PLANS, SITE, buildMailtoInterest } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Planned Pricing",
  description: `Planned pricing for ${SITE.name}: Free, Plus (~Rs 147/mo), Family (~Rs 397/mo), and Business (~Rs 997/mo). Not yet purchasable; no checkout.`,
  path: "/pricing",
});

const COMPARISON_ROWS = [
  {
    feature: "Fraud Checker (7 checkers, 14 languages)",
    free: "Included",
    plus: "Included",
    family: "Included",
    business: "Included",
  },
  {
    feature: "Emergency guidance (1930 & cybercrime.gov.in)",
    free: "Always free",
    plus: "Always free",
    family: "Always free",
    business: "Always free",
  },
  {
    feature: "Government-ID collection",
    free: "Never",
    plus: "Never",
    family: "Never",
    business: "Never",
  },
  {
    feature: "Suite-wide limits across upcoming products",
    free: "Free tier",
    plus: "Higher (planned)",
    family: "Household (planned)",
    business: "Team (planned)",
  },
  {
    feature: "Family Shield workflows (Coming soon)",
    free: "—",
    plus: "—",
    family: "Planned",
    business: "—",
  },
  {
    feature: "Business Shield tools (Coming soon)",
    free: "—",
    plus: "—",
    family: "—",
    business: "Planned",
  },
  {
    feature: "Availability right now",
    free: "Live via Fraud Checker",
    plus: "Launching soon",
    family: "Launching soon",
    business: "Launching soon",
  },
];

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 pb-8 pt-8 sm:px-6 sm:pt-12">
      <div className="max-w-3xl space-y-3">
        <p className="inline-flex rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
          Planned pricing — launching soon
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-5xl">
          One planned subscription, free tier kept on every product
        </h1>
        <p className="text-base leading-relaxed text-zinc-300">
          Paid plans are <strong className="text-zinc-100">not</strong>{" "}
          purchasable yet. There are no payment buttons or card forms on this
          site. These prices are our current plan and may be refined before
          launch. If you want a note when paid plans open, email{" "}
          <a
            href={buildMailtoInterest()}
            className="text-emerald-400 underline decoration-emerald-500/40 underline-offset-4 hover:text-emerald-300"
          >
            {SITE.email}
          </a>
          .
        </p>
      </div>

      <EmergencyStrip />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PLANS.map((plan) => (
          <PlanCard key={plan.id} plan={plan} />
        ))}
      </div>

      <section aria-labelledby="compare-heading" className="space-y-4">
        <h2
          id="compare-heading"
          className="text-2xl font-semibold tracking-tight text-zinc-50"
        >
          Plan comparison (planned)
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-zinc-800">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead className="bg-zinc-900 text-zinc-200">
              <tr>
                <th className="px-4 py-3 font-semibold">Capability</th>
                <th className="px-4 py-3 font-semibold">Free</th>
                <th className="px-4 py-3 font-semibold">Plus (~Rs 147/mo)</th>
                <th className="px-4 py-3 font-semibold">
                  Family (~Rs 397/mo)
                </th>
                <th className="px-4 py-3 font-semibold">
                  Business (~Rs 997/mo)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800 bg-zinc-950 text-zinc-300">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature}>
                  <td className="px-4 py-3 font-medium text-zinc-100">
                    {row.feature}
                  </td>
                  <td className="px-4 py-3">{row.free}</td>
                  <td className="px-4 py-3">{row.plus}</td>
                  <td className="px-4 py-3">{row.family}</td>
                  <td className="px-4 py-3">{row.business}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="text-lg font-semibold text-zinc-100">
          Want early updates without spam?
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-300">
          We do not run a tracking waitlist form in Milestone 1. Send a quick
          email to express interest in a planned tier, or read our{" "}
          <Link
            href="/privacy"
            className="text-emerald-400 underline decoration-emerald-500/40 underline-offset-4 hover:text-emerald-300"
          >
            privacy policy
          </Link>
          .
        </p>
        <div className="mt-4">
          <a
            href={buildMailtoInterest()}
            className="inline-flex items-center rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-zinc-950 transition-transform hover:scale-[1.02] hover:bg-emerald-400"
          >
            Email {SITE.email}
          </a>
        </div>
      </section>
    </div>
  );
}
