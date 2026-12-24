import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site-config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    "/about/",
    "/services/",
    "/invisible-grills/",
    "/pigeon-control/",
    "/mosquito-protection/",
    "/gallery/",
    "/contact/",
    "/privacy-policy/",
    "/terms-and-conditions/",
  ];

  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${SITE_CONFIG.siteUrl}${route}`,
    lastModified,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route.includes("policy") || route.includes("terms") ? 0.3 : 0.8,
  }));
}
