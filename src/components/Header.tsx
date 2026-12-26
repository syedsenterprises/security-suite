import Link from "next/link";
import { SITE } from "@/lib/site";

const NAV_LINKS = [
  { href: "/products", label: "Products" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3 sm:flex-nowrap sm:px-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 text-sm font-semibold tracking-tight text-zinc-100 transition-opacity hover:opacity-90"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-emerald-500/40 bg-emerald-500/10 text-emerald-400"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          </span>
          <span className="whitespace-nowrap">
            {SITE.brand}
            <span className="hidden text-zinc-400 sm:inline">
              {" "}
              · {SITE.shortName}
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="flex w-full items-center gap-1 sm:w-auto sm:gap-2"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-2 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:bg-zinc-900 hover:text-zinc-100 sm:px-3 sm:text-sm"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={SITE.fraudCheckerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-lg bg-emerald-500 px-3 py-1.5 text-sm font-semibold text-zinc-950 transition-transform hover:scale-[1.02] hover:bg-emerald-400 md:inline-flex"
          >
            Fraud Checker
          </a>
        </nav>
      </div>
    </header>
  );
}
