import { EmergencyStrip } from "@/components/EmergencyStrip";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Grievance Officer",
  description: `Grievance officer details for ${SITE.name}: ${SITE.founder}, ${SITE.email}, ${SITE.location}. 48-hour acknowledgement and 15-day resolution target.`,
  path: "/grievance",
});

export default function GrievancePage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 pb-8 pt-8 sm:px-6 sm:pt-12">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
          Grievance Redressal · DPDP-aligned
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
          Grievance officer
        </h1>
        <p className="text-sm text-zinc-300">
          For privacy requests, content concerns, or complaints relating to{" "}
          {SITE.name}.
        </p>
      </div>

      <EmergencyStrip />

      <section className="space-y-4 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 text-sm leading-relaxed text-zinc-300">
        <dl className="grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Grievance Officer
            </dt>
            <dd className="mt-1 text-base font-medium text-zinc-100">
              {SITE.founder}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Organisation &amp; Location
            </dt>
            <dd className="mt-1 text-base font-medium text-zinc-100">
              {SITE.brand}, {SITE.location}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Email
            </dt>
            <dd className="mt-1">
              <a
                href={`mailto:${SITE.email}?subject=${encodeURIComponent("Grievance — Syeds Enterprises Security Suite")}`}
                className="text-base font-medium text-emerald-400 underline decoration-emerald-500/40 underline-offset-4 hover:text-emerald-300"
              >
                {SITE.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Response timeline
            </dt>
            <dd className="mt-1 text-base font-medium text-zinc-100">
              48-hour acknowledgement · 15-day resolution
            </dd>
          </div>
        </dl>

        <div className="border-t border-zinc-800 pt-4 text-zinc-300">
          <h2 className="text-base font-semibold text-zinc-100">
            What to include in your email
          </h2>
          <p className="mt-2">
            Please describe the page or issue clearly and share the email
            address where you want our reply. Do{" "}
            <strong className="text-zinc-100">not</strong> email government IDs
            (such as Aadhaar or PAN), banking PINs, or OTPs.
          </p>
        </div>
      </section>
    </div>
  );
}
