import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants/site";
import {
  getPublishedBlogPosts,
  getPublishedCaseStudies,
  getPublishedProjects,
  getPublishedServices,
} from "@/server/repositories/content.repository";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/services",
    "/projects",
    "/case-studies",
    "/ai-lab",
    "/blog",
    "/resources",
    "/founder",
    "/contact",
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  try {
    const [services, projects, caseStudies, posts] = await Promise.all([
      getPublishedServices(),
      getPublishedProjects(),
      getPublishedCaseStudies(),
      getPublishedBlogPosts(),
    ]);

    return [
      ...staticRoutes,
      ...services.map((s) => ({
        url: `${SITE_URL}/services/${s.slug}`,
        lastModified: new Date(s.updated_at),
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
      ...projects.map((p) => ({
        url: `${SITE_URL}/projects/${p.slug}`,
        lastModified: new Date(p.updated_at),
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
      ...caseStudies.map((c) => ({
        url: `${SITE_URL}/case-studies/${c.slug}`,
        lastModified: new Date(c.updated_at),
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
      ...posts.map((post) => ({
        url: `${SITE_URL}/blog/${post.slug}`,
        lastModified: new Date(post.updated_at),
        changeFrequency: "weekly" as const,
        priority: 0.6,
      })),
    ];
  } catch {
    return staticRoutes;
  }
}
