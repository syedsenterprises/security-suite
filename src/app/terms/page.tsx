import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Terms of Use",
  description: `Plain-language terms of use for ${SITE.name} (${SITE.url}), operated by ${SITE.brand}.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 pb-8 pt-8 sm:px-6 sm:pt-12">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
          Terms of Use
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
          Terms of use
        </h1>
        <p className="text-sm text-zinc-400">
          Operated by {SITE.brand}, {SITE.location}
        </p>
      </div>

      <section className="space-y-4 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 text-sm leading-relaxed text-zinc-300">
        <h2 className="text-lg font-semibold text-zinc-100">
          1. Purpose of this site
        </h2>
        <p>
          {SITE.url} is the product directory, planned pricing overview, and
          trust centre for {SITE.name}. It provides general information and
          links to live tools and official Indian cybercrime reporting channels.
        </p>

        <h2 className="text-lg font-semibold text-zinc-100">
          2. No guarantees or legal advice
        </h2>
        <p>
          Nothing on this site is legal, financial, or law-enforcement advice.
          No automated security tool can guarantee complete safety. If you
          suspect fraud or have lost money, immediately call{" "}
          <strong className="text-zinc-100">{SITE.emergencyPhone}</strong> or
          report at{" "}
          <a
            href={SITE.cybercrimeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-400 underline decoration-emerald-500/40 underline-offset-4"
          >
            cybercrime.gov.in
          </a>
          .
        </p>

        <h2 className="text-lg font-semibold text-zinc-100">
          3. Planned products and pricing
        </h2>
        <p>
          Products marked &ldquo;Coming soon&rdquo; are not live yet. Prices
          shown on the{" "}
          <Link
            href="/pricing"
            className="text-emerald-400 underline decoration-emerald-500/40 underline-offset-4"
          >
            pricing page
          </Link>{" "}
          are planned pricing — launching soon, and do not constitute an offer
          for immediate purchase.
        </p>

        <h2 className="text-lg font-semibold text-zinc-100">
          4. Brand and site code
        </h2>
        <p>
          Where suite home site code is shared openly under an MIT licence note,
          that applies only to the site code. The &ldquo;{SITE.brand}&rdquo;
          name and brand identity remain the property of {SITE.brand}.
        </p>

        <h2 className="text-lg font-semibold text-zinc-100">
          5. Contact and grievance
        </h2>
        <p>
          Questions about these terms can be emailed to{" "}
          <a
            href={`mailto:${SITE.email}`}
            className="text-emerald-400 underline decoration-emerald-500/40 underline-offset-4"
          >
            {SITE.email}
          </a>{" "}
          or escalated via our{" "}
          <Link
            href="/grievance"
            className="text-emerald-400 underline decoration-emerald-500/40 underline-offset-4"
          >
            Grievance Officer
          </Link>{" "}
          page.
        </p>
      </section>
    </div>
  );
}
