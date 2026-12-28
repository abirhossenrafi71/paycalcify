import { CALCULATOR_TOOLS } from "@/data/calculators";
import { SITE_URL } from "@/lib/seo";

const LAST_MODIFIED = new Date("2026-12-28T00:00:00.000Z");

export default function sitemap() {
  const calculatorRoutes = CALCULATOR_TOOLS.filter((tool) => tool.href).map(
    (tool) => ({
      url: `${SITE_URL}${tool.href}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.9,
    })
  );

  const staticRoutes = [
    {
      url: `${SITE_URL}/jobs`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  return [
    {
      url: SITE_URL,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    ...calculatorRoutes,
    ...staticRoutes,
  ];
}
