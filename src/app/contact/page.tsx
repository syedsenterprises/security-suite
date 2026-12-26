import Link from "next/link";
import { EmergencyStrip } from "@/components/EmergencyStrip";
import { buildMetadata } from "@/lib/metadata";
import { SITE, buildMailtoInterest } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Contact",
  description: `Contact ${SITE.brand} (${SITE.location}) at ${SITE.email} for suite questions, planned pricing interest, or privacy requests.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 pb-8 pt-8 sm:px-6 sm:pt-12">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
          Contact
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
          Contact {SITE.brand}
        </h1>
        <p className="text-sm text-zinc-300">
          Direct email contact only — we do not run tracking contact forms in
          Milestone 1.
        </p>
      </div>

      <EmergencyStrip />

      <div className="grid gap-4 sm:grid-cols-2">
        <section className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="text-lg font-semibold text-zinc-100">Email</h2>
          <p className="mt-2 text-sm text-zinc-300">
            For general questions, planned pricing interest, or feedback on
            Fraud Checker:
          </p>
          <p className="mt-4">
            <a
              href={buildMailtoInterest()}
              className="inline-flex items-center rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-zinc-950 transition-transform hover:scale-[1.02] hover:bg-emerald-400"
            >
              {SITE.email}
            </a>
          </p>
        </section>

        <section className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="text-lg font-semibold text-zinc-100">Location</h2>
          <p className="mt-2 text-sm text-zinc-300">
            {SITE.brand}
            <br />
            {SITE.location}
          </p>
          <p className="mt-3 text-xs text-zinc-400">
            We publish city and country only — no residential address or
            personal phone number. For formal complaints or data requests, visit
            our{" "}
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
    </div>
  );
}
