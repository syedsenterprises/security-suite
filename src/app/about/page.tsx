import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";

export const metadata = buildMetadata({
  title: "About",
  description: `About ${SITE.brand}, founder ${SITE.founder} in ${SITE.location}, why ${SITE.name} exists, our methodology, and our honest limits.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-10 px-4 pb-8 pt-8 sm:px-6 sm:pt-12">
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
          About
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-5xl">
          Built in Hyderabad for everyday digital safety in India
        </h1>
        <p className="text-base leading-relaxed text-zinc-300">
          {SITE.name} is founded by{" "}
          <strong className="text-zinc-100">{SITE.founder}</strong> under{" "}
          <strong className="text-zinc-100">{SITE.brand}</strong> in{" "}
          {SITE.location}.
        </p>
      </div>

      <section className="space-y-3 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="text-xl font-semibold text-zinc-100">
          Why the suite exists
        </h2>
        <p className="text-sm leading-relaxed text-zinc-300">
          Most scam and digital-safety tools are either built for Western threat
          models, locked behind paywalls when someone is already panicked, or
          only written in English. {SITE.brand} started with{" "}
          <a
            href={SITE.fraudCheckerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-400 underline decoration-emerald-500/40 underline-offset-4 hover:text-emerald-300"
          >
            Fraud Checker
          </a>{" "}
          to give people in India fast, plain-language checks across 14
          languages — and this suite home organises what is live now and what is
          planned next.
        </p>
      </section>

      <section className="space-y-3 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="text-xl font-semibold text-zinc-100">Methodology</h2>
        <ul className="space-y-2 text-sm leading-relaxed text-zinc-300">
          <li>
            • <strong className="text-zinc-100">Rules decide, AI explains:</strong>{" "}
            In Fraud Checker, deterministic rules decide the risk verdict. AI is
            used only to explain those signals clearly.
          </li>
          <li>
            • <strong className="text-zinc-100">Data minimisation:</strong> This
            suite home sets no tracking cookies, runs no analytics, and collects
            no government IDs.
          </li>
          <li>
            • <strong className="text-zinc-100">Official escalation:</strong>{" "}
            We always point people to free official Indian channels —{" "}
            {SITE.emergencyPhone},{" "}
            <a
              href={SITE.cybercrimeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 underline decoration-emerald-500/40 underline-offset-4"
            >
              cybercrime.gov.in
            </a>
            , and{" "}
            <a
              href={SITE.sancharSaathiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 underline decoration-emerald-500/40 underline-offset-4"
            >
              Sanchar Saathi
            </a>
            .
          </li>
        </ul>
      </section>

      <section className="space-y-3 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="text-xl font-semibold text-zinc-100">Honest limits</h2>
        <p className="text-sm leading-relaxed text-zinc-300">
          We are not a bank, telecom operator, law-enforcement agency, or
          government portal. No tool can guarantee that a link, message, phone
          call, or app is completely safe. Scammers adapt quickly, so always
          verify independently before sending money or sharing sensitive
          information.
        </p>
        <p className="text-sm text-zinc-400">
          Need to reach us? See{" "}
          <Link
            href="/contact"
            className="text-emerald-400 underline decoration-emerald-500/40 underline-offset-4"
          >
            Contact
          </Link>{" "}
          or{" "}
          <Link
            href="/grievance"
            className="text-emerald-400 underline decoration-emerald-500/40 underline-offset-4"
          >
            Grievance Officer
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
