import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://resumeforge.vercel.app";

  const routes = [
    "",
    "/builder",
    "/templates",
    "/ats-checker",
    "/keyword-matcher",
    "/grammar-checker",
    "/resume-summary-generator",
    "/skills-generator",
    "/bullet-optimizer",
    "/action-verbs",
    "/cover-letter-builder",
    "/linkedin-tools",
    "/examples",
    "/blog",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));
}
