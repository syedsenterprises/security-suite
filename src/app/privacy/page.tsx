import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: `Plain-language, DPDP-aligned privacy policy for ${SITE.name}. No tracking cookies, no analytics, no stored user inputs, no government-ID collection.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 pb-8 pt-8 sm:px-6 sm:pt-12">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
          Privacy Policy · DPDP-aligned
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
          Privacy policy
        </h1>
        <p className="text-sm text-zinc-400">
          Applies to {SITE.url} · Effective 2026 · {SITE.brand}, {SITE.location}
        </p>
      </div>

      <section className="space-y-4 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 text-sm leading-relaxed text-zinc-300">
        <h2 className="text-lg font-semibold text-zinc-100">
          1. What we collect on this site
        </h2>
        <p>
          In Milestone 1, this suite home site is informational only. We do{" "}
          <strong className="text-zinc-100">not</strong> store user inputs, run
          forms, set tracking cookies, run analytics scripts, or collect
          government IDs (such as Aadhaar, PAN, or passport numbers).
        </p>

        <h2 className="text-lg font-semibold text-zinc-100">
          2. Email contact
        </h2>
        <p>
          If you choose to email{" "}
          <a
            href={`mailto:${SITE.email}`}
            className="text-emerald-400 underline decoration-emerald-500/40 underline-offset-4"
          >
            {SITE.email}
          </a>
          , we receive the email address and message you voluntarily send. We
          use it only to reply to your enquiry or share launch updates if you
          asked for them. We do not sell or rent email addresses.
        </p>

        <h2 className="text-lg font-semibold text-zinc-100">
          3. Standard server logs
        </h2>
        <p>
          Like any website on the internet, hosting infrastructure may process
          standard technical request data (such as IP address, browser type, and
          timestamp) briefly to deliver pages and keep the service secure.
        </p>

        <h2 className="text-lg font-semibold text-zinc-100">
          4. External links
        </h2>
        <p>
          Links to{" "}
          <a
            href={SITE.fraudCheckerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-400 underline decoration-emerald-500/40 underline-offset-4"
          >
            fraud.syedsenterprises.org
          </a>
          , cybercrime.gov.in, and Sanchar Saathi take you to separate sites
          with their own privacy notices.
        </p>

        <h2 className="text-lg font-semibold text-zinc-100">
          5. Your rights under India&apos;s DPDP Act principles
        </h2>
        <p>
          You can ask what personal information we hold from your email
          correspondence, request correction, or ask us to delete it by writing
          to{" "}
          <a
            href={`mailto:${SITE.email}`}
            className="text-emerald-400 underline decoration-emerald-500/40 underline-offset-4"
          >
            {SITE.email}
          </a>
          . For escalations, see our{" "}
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
