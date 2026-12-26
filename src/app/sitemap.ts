import type { MetadataRoute } from "next";
import { ROUTES, SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((route) => ({
    url: `${SITE.url}${route === "/" ? "" : route}`,
    changeFrequency: route === "/" || route === "/products" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route === "/products" || route === "/pricing" ? 0.8 : 0.6,
  }));
}
