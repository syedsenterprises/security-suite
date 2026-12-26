# Syeds Enterprises Security Suite

Suite home for Indian security products by **Syeds Enterprises** (Hyderabad, India): [security.syedsenterprises.org](https://security.syedsenterprises.org).

This site is the product directory, planned pricing overview, and trust centre for the suite. It is not another checker.

## Live product

- **Fraud Checker** — [fraud.syedsenterprises.org](https://fraud.syedsenterprises.org) (Live)
  - 7 scam and risk checkers in 14 Indian languages
  - Deterministic rules decide the verdict; AI explains the signals in plain language
  - Free tier available; no government-ID collection

## Planned products (Coming soon)

These products do **not** exist yet and are shown as unclickable **Coming soon** entries on the site:

- Privacy Shield Pro
- Call Shield
- UPI Guard
- App Scanner
- Family Shield
- Business Shield

## Planned pricing

> **Planned pricing — launching soon.** Paid plans are not yet purchasable. There is no checkout, no payment buttons, and no card forms on this site.

- **Free** — ₹0 (live via Fraud Checker; free tier planned on every product to protect people in an active scam)
- **Plus** — ~Rs 147/mo (planned pricing — launching soon)
- **Family** — ~Rs 397/mo (planned pricing — launching soon)
- **Business** — ~Rs 997/mo (planned pricing — launching soon)

Early interest: [founder@syedsenterprises.org](mailto:founder@syedsenterprises.org).

## Emergency guidance (always free)

- National Cyber Crime Helpline: **1930**
- National Cyber Crime Reporting Portal: [cybercrime.gov.in](https://cybercrime.gov.in)
- Telecom fraud reporting: [Sanchar Saathi](https://sancharsaathi.gov.in)

## Honesty & privacy principles

- Never claim "100% safe" or invent user counts, ratings, reviews, awards, or partnerships.
- Rules decide, AI explains (in Fraud Checker).
- No tracking cookies, no analytics, no stored user inputs, and no government-ID collection on this site.
- DPDP-aligned plain language with published Grievance Officer details (Syed Shahed, 48-hour acknowledgement / 15-day resolution).

## Tech stack

- Next.js App Router (`16.x`) + TypeScript + Tailwind CSS (`4.x`)
- Static prerendering for all routes, `sitemap.xml`, `robots.txt`, `llms.txt`
- Built-in security headers in `next.config.ts` (CSP, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`, `poweredByHeader: false`)
- Generated shield icons (`icon.tsx`, `apple-icon.tsx`) and `opengraph-image.tsx` (1200×630) via `next/og`
- Zero external runtime dependencies; tests run with Node's built-in `node --test`

## Local run steps

```bash
npm install
npm run typecheck
npm run lint
npm run build
npm test
npm start
```

Open `http://127.0.0.1:3000`.

## Contact

- **Founder & Grievance Officer:** Syed Shahed
- **Organisation:** Syeds Enterprises, Hyderabad, India
- **Email:** [founder@syedsenterprises.org](mailto:founder@syedsenterprises.org)

## Licence & brand

The suite home site code is released under the **MIT Licence** (see [LICENSE](./LICENSE)). The **Syeds Enterprises** name and brand assets remain reserved to Syeds Enterprises.
