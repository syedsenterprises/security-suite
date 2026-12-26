import Link from "next/link";
import { EmergencyStrip } from "@/components/EmergencyStrip";
import { ProductCard } from "@/components/ProductCard";
import { buildMetadata } from "@/lib/metadata";
import { PRODUCTS, SITE } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Product Directory",
  description: `All products in ${SITE.name}. Fraud Checker is live at fraud.syedsenterprises.org; six planned products are marked Coming soon.`,
  path: "/products",
});

export default function ProductsPage() {
  const liveCount = PRODUCTS.filter((p) => p.status === "live").length;
  const comingSoonCount = PRODUCTS.filter(
    (p) => p.status === "coming-soon"
  ).length;

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 pb-8 pt-8 sm:px-6 sm:pt-12">
      <div className="max-w-3xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
          Product directory
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-5xl">
          Every product in the suite
        </h1>
        <p className="text-base leading-relaxed text-zinc-300">
          {liveCount} product is live today and {comingSoonCount} products are
          planned and marked Coming soon. Coming-soon cards are not clickable so
          you can always tell what is real right now.
        </p>
      </div>

      <EmergencyStrip />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PRODUCTS.map((product) => (
          <ProductCard key={product.id} product={product} expanded />
        ))}
      </div>

      <section className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="text-lg font-semibold text-zinc-100">
          How these products fit together
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-300">
          Every product in {SITE.name} is designed to share one planned account
          and subscription while keeping a free tier for urgent checks. Read our{" "}
          <Link
            href="/pricing"
            className="text-emerald-400 underline decoration-emerald-500/40 underline-offset-4 hover:text-emerald-300"
          >
            planned pricing
          </Link>{" "}
          or our{" "}
          <Link
            href="/about"
            className="text-emerald-400 underline decoration-emerald-500/40 underline-offset-4 hover:text-emerald-300"
          >
            methodology and honest limits
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
