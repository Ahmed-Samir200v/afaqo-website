import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { getAllCaseStudies } from "@/content/projects/case-studies";

export const dynamic = "force-static";

// `lastModified` is omitted on purpose: a build timestamp on every URL is inaccurate and teaches crawlers to ignore it.
export default function sitemap(): MetadataRoute.Sitemap {

  const staticRoutes = [
    "",
    "/work",
    "/services",
    "/services/extended-reality",
    "/services/interactive-3d",
    "/services/real-time-3d-production",
    "/services/simulation-immersive-training",
    "/industries",
    "/technology-ai",
    "/about",
    "/simulxr",
    "/contact",
  ];

  const routes: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: route === "" ? `${SITE_URL}/` : `${SITE_URL}${route}/`,
    changeFrequency: "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  const caseStudies = getAllCaseStudies();
  const caseStudyRoutes: MetadataRoute.Sitemap = caseStudies.map((cs) => ({
    url: `${SITE_URL}/work/${cs.slug}/`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...routes, ...caseStudyRoutes];
}
