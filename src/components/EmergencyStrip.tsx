import { SITE } from "@/lib/site";

export function EmergencyStrip() {
  return (
    <section
      aria-label="Free emergency cybercrime guidance"
      className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 text-sm text-zinc-100"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-zinc-200">
          <span className="font-semibold text-emerald-300">
            Active scam? Free emergency help:
          </span>{" "}
          Report immediately through official Indian channels.
        </p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <a
            href={`tel:${SITE.emergencyPhone}`}
            className="inline-flex items-center gap-1.5 font-semibold text-emerald-300 underline decoration-emerald-500/60 underline-offset-4 hover:text-emerald-200"
          >
            Call {SITE.emergencyPhone}
          </a>
          <a
            href={SITE.cybercrimeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-emerald-300 underline decoration-emerald-500/60 underline-offset-4 hover:text-emerald-200"
          >
            cybercrime.gov.in
          </a>
        </div>
      </div>
    </section>
  );
}
