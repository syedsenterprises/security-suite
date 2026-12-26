export const SITE = {
  brand: "Syeds Enterprises",
  name: "Syeds Enterprises Security Suite",
  shortName: "Security Suite",
  url: "https://security.syedsenterprises.org",
  fraudCheckerUrl: "https://fraud.syedsenterprises.org",
  founder: "Syed Shahed",
  location: "Hyderabad, India",
  email: "founder@syedsenterprises.org",
  emergencyPhone: "1930",
  cybercrimeUrl: "https://cybercrime.gov.in",
  sancharSaathiUrl: "https://sancharsaathi.gov.in",
  description:
    "Security tools built for India by Syeds Enterprises. One suite, one subscription, products in Indian languages. Fraud Checker is live now with 7 checkers in 14 languages.",
} as const;

export interface Product {
  id: string;
  name: string;
  status: "live" | "coming-soon";
  statusLabel: "Live" | "Coming soon";
  summary: string;
  details: string[];
  href?: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "fraud-checker",
    name: "Fraud Checker",
    status: "live",
    statusLabel: "Live",
    summary:
      "7 scam and risk checkers in 14 Indian languages. Rules decide the verdict; AI explains it in plain words.",
    details: [
      "7 focused checkers for common Indian scam patterns",
      "Available in 14 languages with plain-language explanations",
      "Deterministic rules decide the result; AI only explains the signals",
      "Free to use with no government-ID collection",
    ],
    href: SITE.fraudCheckerUrl,
  },
  {
    id: "privacy-shield-pro",
    name: "Privacy Shield Pro",
    status: "coming-soon",
    statusLabel: "Coming soon",
    summary:
      "Planned browser and device privacy hygiene checks tailored to Indian digital habits.",
    details: [
      "Planned permission and tracking exposure checklists",
      "Plain-language steps without storing personal browsing history",
    ],
  },
  {
    id: "call-shield",
    name: "Call Shield",
    status: "coming-soon",
    statusLabel: "Coming soon",
    summary:
      "Planned spam and scam call risk guidance referencing official Indian reporting channels.",
    details: [
      "Planned guidance for impersonation, digital-arrest, and courier scam calls",
      "Direct reminders to report through 1930, cybercrime.gov.in, and Sanchar Saathi",
    ],
  },
  {
    id: "upi-guard",
    name: "UPI Guard",
    status: "coming-soon",
    statusLabel: "Coming soon",
    summary:
      "Planned pre-payment safety checks for suspicious UPI handles, collect requests, and QR prompts.",
    details: [
      "Planned risk signals for common UPI collect and screen-share scams",
      "Zero bank-credential or PIN collection",
    ],
  },
  {
    id: "app-scanner",
    name: "App Scanner",
    status: "coming-soon",
    statusLabel: "Coming soon",
    summary:
      "Planned risk checks for sideloaded APK files and overly broad app permissions.",
    details: [
      "Planned review of risky permission combinations used by loan and remote-access apps",
      "Clear plain-language warnings, never absolute guarantees",
    ],
  },
  {
    id: "family-shield",
    name: "Family Shield",
    status: "coming-soon",
    statusLabel: "Coming soon",
    summary:
      "Planned multi-member protection workflows for parents, elders, and households.",
    details: [
      "Planned shared alerts and easy-to-read Indian-language guidance",
      "Designed so older family members can verify a suspicious message before acting",
    ],
  },
  {
    id: "business-shield",
    name: "Business Shield",
    status: "coming-soon",
    statusLabel: "Coming soon",
    summary:
      "Planned lightweight scam awareness and invoice/vendor verification tools for small Indian businesses.",
    details: [
      "Planned team checklists for payment-redirection and phishing messages",
      "Built for SMBs that do not have a full-time security team",
    ],
  },
];

export interface Plan {
  id: string;
  name: string;
  price: string;
  cadence: string;
  badge: string;
  summary: string;
  highlights: string[];
  isFree?: boolean;
}

export const PLANS: Plan[] = [
  {
    id: "free",
    name: "Free",
    price: "₹0",
    cadence: "forever",
    badge: "Available via Fraud Checker",
    summary:
      "Protects anyone dealing with an active scam. Every product in the suite is planned to keep a free tier.",
    highlights: [
      "Access to Fraud Checker (7 checkers, 14 languages)",
      "Emergency guidance (1930 & cybercrime.gov.in) always free",
      "No account or government ID required to check a threat",
      "Core honest-limits and safety explanations",
    ],
    isFree: true,
  },
  {
    id: "plus",
    name: "Plus",
    price: "~Rs 147",
    cadence: "/mo",
    badge: "Planned pricing — launching soon",
    summary:
      "For individuals who want higher limits and suite-wide benefits across products as they launch.",
    highlights: [
      "One planned subscription across Syeds Enterprises Security Suite products",
      "Higher usage limits on live and upcoming tools",
      "Priority access to Privacy Shield Pro, Call Shield, UPI Guard, and App Scanner",
      "No government-ID collection",
    ],
  },
  {
    id: "family",
    name: "Family",
    price: "~Rs 397",
    cadence: "/mo",
    badge: "Planned pricing — launching soon",
    summary:
      "For households supporting parents, elders, and multiple devices under one planned plan.",
    highlights: [
      "Everything planned in Plus for household members",
      "Planned Family Shield workflows once launched",
      "Plain-language guidance in 14 Indian languages",
      "Emergency reporting links always free",
    ],
  },
  {
    id: "business",
    name: "Business",
    price: "~Rs 997",
    cadence: "/mo",
    badge: "Planned pricing — launching soon",
    summary:
      "For small businesses and teams that want shared scam-verification tools as Business Shield rolls out.",
    highlights: [
      "Planned team access across suite products",
      "Planned Business Shield checklists and invoice/vendor safety tools",
      "Email support from Hyderabad, India",
      "DPDP-aligned data-minimisation approach",
    ],
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: "What is the Syeds Enterprises Security Suite?",
    answer:
      "It is a family of practical security tools built for India by Syeds Enterprises, designed around one suite, one planned subscription, and Indian languages. Fraud Checker is the first live product; the other six products are planned and marked Coming soon.",
  },
  {
    question: "Is Fraud Checker free?",
    answer:
      "Yes. Fraud Checker is live at fraud.syedsenterprises.org with a free tier covering 7 checkers across 14 Indian languages, and emergency guidance (1930 and cybercrime.gov.in) is always free. Every product in the suite is planned to keep a free tier so people in an active scam can get help.",
  },
  {
    question: "When do paid plans launch?",
    answer:
      "Paid plans (Plus ~Rs 147/mo, Family ~Rs 397/mo, Business ~Rs 997/mo) are planned pricing — launching soon. There is no checkout on this site yet. If you want early updates, email founder@syedsenterprises.org.",
  },
  {
    question: "Is my data stored?",
    answer:
      "No. This suite home site sets no tracking cookies, runs no analytics, stores no user inputs, and never asks for government IDs such as Aadhaar or PAN. It is designed to be DPDP-aligned through data minimisation.",
  },
  {
    question: "Which languages are supported?",
    answer:
      "This suite home site is currently in English. Fraud Checker — the live product at fraud.syedsenterprises.org — supports 14 Indian languages so people can read risk signals in the language they are most comfortable with.",
  },
];

export const ROUTES = [
  "/",
  "/products",
  "/pricing",
  "/about",
  "/privacy",
  "/terms",
  "/contact",
  "/grievance",
] as const;

export const HOW_IT_WORKS = [
  {
    title: "One account",
    body: "A single planned suite account will connect upcoming products so you do not have to juggle separate logins.",
  },
  {
    title: "One subscription",
    body: "When paid plans launch, one subscription is designed to unlock benefits across Syeds Enterprises Security Suite products.",
  },
  {
    title: "Free tier on every product",
    body: "Every product is committed to keeping a free tier so anyone facing a live scam can check suspicious signals without paying.",
  },
  {
    title: "Emergency guidance always free",
    body: "Official Indian reporting channels — National Cyber Crime Helpline 1930 and cybercrime.gov.in — stay visible and free for everyone.",
  },
];

export const TRUST_PROMISES = [
  {
    title: "Rules decide, AI explains",
    body: "In Fraud Checker, deterministic rules decide the risk verdict. AI is used to explain those signals in plain language, not to guess blindly.",
  },
  {
    title: "No data storage on this site",
    body: "Milestone 1 stores no user inputs, sets no tracking cookies, and runs no analytics scripts.",
  },
  {
    title: "No government-ID collection",
    body: "We never ask for Aadhaar, PAN, passport numbers, banking PINs, or OTPs anywhere in the suite.",
  },
  {
    title: "Honest limits",
    body: "No automated tool can guarantee a message, link, or call is completely safe. Always verify independently when money or personal data is involved.",
  },
  {
    title: "DPDP-aligned approach",
    body: "Built around India's Digital Personal Data Protection principles: collect as little as possible, be plain about what happens, and publish grievance details.",
  },
];

export function buildMailtoInterest(planName?: string): string {
  const subject = planName
    ? `Interest in Syeds Enterprises Security Suite (${planName} plan)`
    : "Interest in Syeds Enterprises Security Suite";
  const body = planName
    ? `Hi Syed Shahed,\n\nI would like to hear when the planned ${planName} plan for Syeds Enterprises Security Suite launches.\n`
    : `Hi Syed Shahed,\n\nI would like to hear updates about Syeds Enterprises Security Suite.\n`;
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
