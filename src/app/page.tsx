import Link from "next/link";
import { EmergencyStrip } from "@/components/EmergencyStrip";
import { ProductCard } from "@/components/ProductCard";
import { PlanCard } from "@/components/PlanCard";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import {
  FAQS,
  HOW_IT_WORKS,
  PLANS,
  PRODUCTS,
  SITE,
  TRUST_PROMISES,
  buildMailtoInterest,
} from "@/lib/site";

export const metadata = buildMetadata({
  title: "Syeds Enterprises Security Suite — Security tools built for India",
  description: SITE.description,
  path: "/",
});

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl space-y-16 px-4 pb-8 pt-6 sm:space-y-20 sm:px-6 sm:pt-12">
      <JsonLd data={faqSchema} />

      {/* Hero + Emergency Strip (sized cleanly for 390x844 and 1280x800 first screen) */}
      <section className="reveal space-y-6 sm:space-y-8">
        <div className="max-w-3xl space-y-4">
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-emerald-400"
            />
            {SITE.brand} · Fraud Checker is live
          </p>

          <h1 className="text-4xl font-semibold tracking-tight text-zinc-50 sm:text-6xl sm:leading-[1.08]">
            Security tools built for India.
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            One suite, one planned subscription, products in Indian languages.
            Start today with Fraud Checker — 7 checkers in 14 languages.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={SITE.fraudCheckerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-zinc-950 transition-transform hover:scale-[1.02] hover:bg-emerald-400 sm:text-base"
            >
              Open Fraud Checker
              <span aria-hidden="true">→</span>
            </a>
            <Link
              href="/products"
              className="inline-flex items-center rounded-xl border border-zinc-700 bg-zinc-900/70 px-5 py-3 text-sm font-medium text-zinc-100 transition-colors hover:border-zinc-500 sm:text-base"
            >
              View all products
            </Link>
          </div>
        </div>

        <EmergencyStrip />
      </section>

      {/* Products Grid */}
      <section aria-labelledby="products-heading" className="space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="products-heading"
              className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl"
            >
              Suite products
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              One product is live today. Six more are planned and marked Coming
              soon.
            </p>
          </div>
          <Link
            href="/products"
            className="text-sm font-medium text-emerald-400 underline decoration-emerald-500/40 underline-offset-4 hover:text-emerald-300"
          >
            Full product directory →
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* How the suite works */}
      <section aria-labelledby="how-heading" className="space-y-6">
        <div className="max-w-2xl">
          <h2
            id="how-heading"
            className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl"
          >
            How the suite works
          </h2>
          <p className="mt-1 text-sm text-zinc-400">
            Simple structure built around free emergency protection and one
            planned subscription.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS.map((item, idx) => (
            <div
              key={item.title}
              className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5"
            >
              <p className="text-xs font-semibold text-emerald-400">
                0{idx + 1}
              </p>
              <h3 className="mt-2 text-base font-semibold text-zinc-100">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Plans Preview */}
      <section aria-labelledby="plans-heading" className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2
              id="plans-heading"
              className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl"
            >
              Planned pricing
            </h2>
            <p className="mt-1 text-sm text-zinc-300">
              <span className="font-medium text-emerald-300">
                Planned pricing — launching soon.
              </span>{" "}
              Paid plans are not yet purchasable; there is no checkout on this
              site. Free tier protects people in an active scam.
            </p>
          </div>
          <Link
            href="/pricing"
            className="text-sm font-medium text-emerald-400 underline decoration-emerald-500/40 underline-offset-4 hover:text-emerald-300"
          >
            Compare plans →
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>

        <p className="text-xs text-zinc-400">
          Questions or early interest? Email{" "}
          <a
            href={buildMailtoInterest()}
            className="text-emerald-400 underline decoration-emerald-500/40 underline-offset-4 hover:text-emerald-300"
          >
            {SITE.email}
          </a>
          . No payment buttons, no card forms.
        </p>
      </section>

      {/* Trust promises */}
      <section aria-labelledby="trust-heading" className="space-y-6">
        <div className="max-w-2xl">
          <h2
            id="trust-heading"
            className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl"
          >
            Trust promises
          </h2>
          <p className="mt-1 text-sm text-zinc-400">
            Plain rules we hold ourselves to across the suite.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TRUST_PROMISES.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5"
            >
              <h3 className="text-base font-semibold text-zinc-100">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-heading" className="space-y-6">
        <div className="max-w-2xl">
          <h2
            id="faq-heading"
            className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl"
          >
            Frequently asked questions
          </h2>
          <p className="mt-1 text-sm text-zinc-400">
            Straight answers about the suite, pricing, data, and languages.
          </p>
        </div>

        <div className="divide-y divide-zinc-800 rounded-2xl border border-zinc-800 bg-zinc-900/40">
          {FAQS.map((item) => (
            <article key={item.question} className="p-5 sm:p-6">
              <h3 className="text-base font-semibold text-zinc-100">
                {item.question}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                {item.answer}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
