import type { Product } from "@/lib/site";

export function ProductCard({
  product,
  expanded = false,
}: {
  product: Product;
  expanded?: boolean;
}) {
  const isLive = product.status === "live" && Boolean(product.href);

  return (
    <article
      className={`flex h-full flex-col rounded-2xl border p-5 transition-opacity ${
        isLive
          ? "border-emerald-500/50 bg-zinc-900/90"
          : "border-zinc-800 bg-zinc-900/45"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-semibold tracking-tight text-zinc-100">
          {product.name}
        </h3>
        <span
          className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${
            isLive
              ? "border border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
              : "border border-zinc-700 bg-zinc-800/80 text-zinc-400"
          }`}
        >
          {product.statusLabel}
        </span>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-zinc-300">
        {product.summary}
      </p>

      {expanded && (
        <ul className="mt-4 space-y-1.5 border-t border-zinc-800/80 pt-4 text-sm text-zinc-400">
          {product.details.map((line) => (
            <li key={line} className="flex gap-2">
              <span
                aria-hidden="true"
                className={isLive ? "text-emerald-400" : "text-zinc-500"}
              >
                •
              </span>
              <span>{line}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto pt-5">
        {isLive && product.href ? (
          <a
            href={product.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-zinc-950 transition-transform hover:scale-[1.02] hover:bg-emerald-400"
          >
            Open {product.name}
            <span aria-hidden="true">→</span>
          </a>
        ) : (
          <span
            aria-disabled="true"
            className="inline-flex items-center rounded-lg border border-zinc-800 bg-zinc-950/60 px-3 py-1.5 text-xs font-medium text-zinc-500"
          >
            Coming soon — not live yet
          </span>
        )}
      </div>
    </article>
  );
}
