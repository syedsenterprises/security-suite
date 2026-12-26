import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");

function walk(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walk(full));
    else results.push(full);
  }
  return results;
}

const srcFiles = walk(path.join(ROOT, "src"));
const publicFiles = walk(path.join(ROOT, "public"));
const allContentFiles = [...srcFiles, ...publicFiles];

test("brand spelling is always 'Syeds Enterprises' (never 'Syed Enterprises')", () => {
  const siteContent = fs.readFileSync(
    path.join(ROOT, "src/lib/site.ts"),
    "utf8"
  );
  assert.match(siteContent, /Syeds Enterprises/);

  for (const file of allContentFiles) {
    const text = fs.readFileSync(file, "utf8");
    assert.ok(
      !/\bSyed Enterprises\b/i.test(text),
      `Forbidden misspelling 'Syed Enterprises' found in ${path.relative(ROOT, file)}`
    );
  }
});

test("separate Web3 product is not mentioned anywhere in src or public", () => {
  const forbidden = ["web", "3", "user"].join("");
  const re = new RegExp(forbidden, "i");
  for (const file of allContentFiles) {
    const text = fs.readFileSync(file, "utf8");
    assert.ok(
      !re.test(text),
      `Forbidden separate-product mention found in ${path.relative(ROOT, file)}`
    );
  }
});

test("no '100% safe' claim anywhere in src or public", () => {
  for (const file of allContentFiles) {
    const text = fs.readFileSync(file, "utf8");
    assert.ok(
      !/100%\s*safe/i.test(text),
      `Dishonest '100% safe' claim found in ${path.relative(ROOT, file)}`
    );
  }
});

test("coming-soon products have no live href links and card keeps them unclickable", () => {
  const siteText = fs.readFileSync(path.join(ROOT, "src/lib/site.ts"), "utf8");
  const comingSoonBlocks = siteText.match(
    /status:\s*"coming-soon"[\s\S]*?\}/g
  );
  assert.ok(comingSoonBlocks && comingSoonBlocks.length === 6);
  for (const block of comingSoonBlocks) {
    assert.ok(
      !/href\s*:/.test(block),
      `Coming-soon product must not define href: ${block}`
    );
  }

  const cardText = fs.readFileSync(
    path.join(ROOT, "src/components/ProductCard.tsx"),
    "utf8"
  );
  assert.match(cardText, /isLive && product\.href \? \(/);
  assert.match(cardText, /aria-disabled="true"/);
});

test("planned-pricing disclaimer is present and there are no checkout forms or inputs", () => {
  const pricingText = fs.readFileSync(
    path.join(ROOT, "src/app/pricing/page.tsx"),
    "utf8"
  );
  const homeText = fs.readFileSync(
    path.join(ROOT, "src/app/page.tsx"),
    "utf8"
  );
  assert.match(pricingText, /Planned pricing — launching soon/);
  assert.match(homeText, /Planned pricing — launching soon/);

  for (const file of srcFiles) {
    const text = fs.readFileSync(file, "utf8");
    assert.ok(
      !/<(form|input)\b/i.test(text),
      `No forms or inputs allowed in Milestone 1 (${path.relative(ROOT, file)})`
    );
  }
});

test("sitemap ROUTES match every src/app page.tsx route", () => {
  const siteText = fs.readFileSync(path.join(ROOT, "src/lib/site.ts"), "utf8");
  const routeMatch = siteText.match(/export const ROUTES = \[([\s\S]*?)\] as const;/);
  assert.ok(routeMatch, "ROUTES export not found");
  const declaredRoutes = [...routeMatch[1].matchAll(/"([^"]+)"/g)]
    .map((m) => m[1])
    .sort();

  const appDir = path.join(ROOT, "src/app");
  const pageRoutes = walk(appDir)
    .filter((f) => path.basename(f) === "page.tsx")
    .map((f) => {
      const rel = path.relative(appDir, path.dirname(f)).replace(/\\/g, "/");
      return rel === "" ? "/" : `/${rel}`;
    })
    .sort();

  assert.deepEqual(declaredRoutes, pageRoutes);
});

test("every page.tsx has exactly one h1 tag", () => {
  const pageFiles = walk(path.join(ROOT, "src/app")).filter(
    (f) => path.basename(f) === "page.tsx"
  );
  assert.equal(pageFiles.length, 8);
  for (const file of pageFiles) {
    const text = fs.readFileSync(file, "utf8");
    const count = (text.match(/<h1[\s>]/g) || []).length;
    assert.equal(
      count,
      1,
      `${path.relative(ROOT, file)} has ${count} <h1> tags (expected 1)`
    );
  }
});

test("built HTML contains valid JSON-LD (Organization, WebSite, FAQPage) and sitemap.xml", () => {
  const indexHtmlPath = path.join(ROOT, ".next/server/app/index.html");
  assert.ok(
    fs.existsSync(indexHtmlPath),
    "Run `npm run build` before `npm test` to verify built HTML JSON-LD"
  );
  const html = fs.readFileSync(indexHtmlPath, "utf8");
  const scripts = [
    ...html.matchAll(
      /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g
    ),
  ];
  assert.ok(scripts.length >= 3, `Expected >= 3 JSON-LD blocks, found ${scripts.length}`);

  const types = scripts.map((m) => {
    const parsed = JSON.parse(m[1]);
    return parsed["@type"];
  });
  assert.ok(types.includes("Organization"), "Missing Organization JSON-LD");
  assert.ok(types.includes("WebSite"), "Missing WebSite JSON-LD");
  assert.ok(types.includes("FAQPage"), "Missing FAQPage JSON-LD");

  const sitemapBodyPath = path.join(ROOT, ".next/server/app/sitemap.xml.body");
  assert.ok(fs.existsSync(sitemapBodyPath), "Missing built sitemap.xml.body");
  const sitemapXml = fs.readFileSync(sitemapBodyPath, "utf8");
  assert.match(sitemapXml, /https:\/\/security\.syedsenterprises\.org\/products/);
  assert.match(sitemapXml, /https:\/\/security\.syedsenterprises\.org\/grievance/);
});

test("security headers are configured in next.config.ts and x-powered-by is disabled", () => {
  const cfg = fs.readFileSync(path.join(ROOT, "next.config.ts"), "utf8");
  assert.match(cfg, /poweredByHeader:\s*false/);
  assert.match(cfg, /Content-Security-Policy/);
  assert.match(cfg, /default-src 'self'/);
  assert.match(cfg, /script-src 'self' 'unsafe-inline'/);
  assert.match(cfg, /style-src 'self' 'unsafe-inline'/);
  assert.match(cfg, /img-src 'self' data: blob:/);
  assert.match(cfg, /font-src 'self'/);
  assert.match(cfg, /connect-src 'self'/);
  assert.match(cfg, /frame-ancestors 'none'/);
  assert.match(cfg, /object-src 'none'/);
  assert.match(cfg, /base-uri 'self'/);
  assert.match(cfg, /form-action 'self'/);
  assert.match(cfg, /X-Content-Type-Options/);
  assert.match(cfg, /nosniff/);
  assert.match(cfg, /Referrer-Policy/);
  assert.match(cfg, /no-referrer/);
  assert.match(cfg, /X-Frame-Options/);
  assert.match(cfg, /DENY/);
  assert.match(cfg, /Permissions-Policy/);
  assert.match(cfg, /camera=\(\), microphone=\(\), geolocation=\(\)/);
});

test("built HTML pages include og:image and twitter:image metadata", () => {
  const pages = [
    "index.html",
    "products.html",
    "pricing.html",
    "about.html",
    "privacy.html",
    "terms.html",
    "contact.html",
    "grievance.html",
  ];
  for (const file of pages) {
    const htmlPath = path.join(ROOT, ".next/server/app", file);
    assert.ok(fs.existsSync(htmlPath), `Missing built page: ${file}`);
    const html = fs.readFileSync(htmlPath, "utf8");
    assert.match(
      html,
      /<meta[^>]+property="og:image"[^>]+content="https:\/\/security\.syedsenterprises\.org\/opengraph-image/i,
      `Missing og:image in ${file}`
    );
    assert.match(
      html,
      /<meta[^>]+name="twitter:image"[^>]+content="https:\/\/security\.syedsenterprises\.org\/opengraph-image/i,
      `Missing twitter:image in ${file}`
    );
  }
});

test("README.md, LICENSE, and .github/FUNDING.yml exist with required content", () => {
  const readme = fs.readFileSync(path.join(ROOT, "README.md"), "utf8");
  assert.match(readme, /Syeds Enterprises/);
  assert.match(readme, /Planned pricing — launching soon/);
  assert.match(readme, /fraud\.syedsenterprises\.org/);
  assert.match(readme, /founder@syedsenterprises\.org/);
  assert.ok(!/web3user/i.test(readme), "README must not mention separate Web3 product");

  const license = fs.readFileSync(path.join(ROOT, "LICENSE"), "utf8");
  assert.match(license, /MIT License/);
  assert.match(license, /Syeds Enterprises/);

  const funding = fs.readFileSync(path.join(ROOT, ".github/FUNDING.yml"), "utf8");
  assert.match(funding, /github:\s*syedsenterprises/);
});
