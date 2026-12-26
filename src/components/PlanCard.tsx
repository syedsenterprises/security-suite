import type { Plan } from "@/lib/site";
import { buildMailtoInterest } from "@/lib/site";

export function PlanCard({ plan }: { plan: Plan }) {
  return (
    <article
      className={`flex h-full flex-col rounded-2xl border p-5 ${
        plan.isFree
          ? "border-emerald-500/40 bg-zinc-900/80"
          : "border-zinc-800 bg-zinc-900/50"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-lg font-semibold text-zinc-100">{plan.name}</h3>
      </div>
      <p className="mt-1 text-xs font-medium text-emerald-400/90">
        {plan.badge}
      </p>

      <div className="mt-4 flex items-baseline gap-1">
        <span className="text-3xl font-semibold tracking-tight text-zinc-100">
          {plan.price}
        </span>
        <span className="text-sm text-zinc-400">{plan.cadence}</span>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-zinc-300">
        {plan.summary}
      </p>

      <ul className="mt-4 space-y-2 border-t border-zinc-800/80 pt-4 text-sm text-zinc-400">
        {plan.highlights.map((item) => (
          <li key={item} className="flex gap-2">
            <span aria-hidden="true" className="text-emerald-400">
              ✓
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-5">
        {plan.isFree ? (
          <a
            href="https://fraud.syedsenterprises.org"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-zinc-950 transition-transform hover:scale-[1.01] hover:bg-emerald-400"
          >
            Use Fraud Checker free
          </a>
        ) : (
          <a
            href={buildMailtoInterest(plan.name)}
            className="inline-flex w-full items-center justify-center rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2 text-sm font-medium text-zinc-100 transition-colors hover:border-emerald-500/60 hover:text-emerald-300"
          >
            Email interest
          </a>
        )}
      </div>
    </article>
  );
}
