import Link from "next/link";
import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-zinc-800 bg-zinc-950">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div className="space-y-3 md:col-span-1">
          <p className="text-sm font-semibold text-zinc-100">{SITE.name}</p>
          <p className="text-sm leading-relaxed text-zinc-400">
            Security tools built for India by {SITE.brand}. {SITE.location}.
          </p>
          <p className="text-xs text-zinc-400">
            <a
              href={`mailto:${SITE.email}`}
              className="underline decoration-zinc-700 underline-offset-4 transition-colors hover:text-emerald-400"
            >
              {SITE.email}
            </a>
          </p>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
            Products
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-zinc-400">
            <li>
              <a
                href={SITE.fraudCheckerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-emerald-400"
              >
                Fraud Checker (Live)
              </a>
            </li>
            <li>
              <Link
                href="/products"
                className="transition-colors hover:text-zinc-100"
              >
                Full product directory
              </Link>
            </li>
            <li>
              <Link
                href="/pricing"
                className="transition-colors hover:text-zinc-100"
              >
                Planned pricing
              </Link>
            </li>
            <li className="text-zinc-500">
              Privacy Shield Pro · Call Shield · UPI Guard (Coming soon)
            </li>
            <li className="text-zinc-500">
              App Scanner · Family Shield · Business Shield (Coming soon)
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
            Trust &amp; Legal
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-zinc-400">
            <li>
              <Link href="/about" className="hover:text-zinc-100">
                About &amp; methodology
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-zinc-100">
                Privacy policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-zinc-100">
                Terms of use
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-zinc-100">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/grievance" className="hover:text-zinc-100">
                Grievance officer
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
            Emergency (Always Free)
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-zinc-400">
            <li>
              <a
                href={`tel:${SITE.emergencyPhone}`}
                className="font-semibold text-emerald-400 hover:text-emerald-300"
              >
                Call {SITE.emergencyPhone}
              </a>{" "}
              <span className="text-xs text-zinc-500">
                National Cyber Crime Helpline
              </span>
            </li>
            <li>
              <a
                href={SITE.cybercrimeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-zinc-700 underline-offset-4 hover:text-emerald-400"
              >
                cybercrime.gov.in
              </a>
            </li>
            <li>
              <a
                href={SITE.sancharSaathiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-zinc-700 underline-offset-4 hover:text-emerald-400"
              >
                Sanchar Saathi
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-zinc-800/80">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© {new Date().getFullYear()} {SITE.brand}. {SITE.location}.</p>
          <p>
            Suite home site code: MIT licence note applies to open site code
            only; the {SITE.brand} name and brand assets remain ours. No
            tracking cookies. No analytics.
          </p>
        </div>
      </div>
    </footer>
  );
}
