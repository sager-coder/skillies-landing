import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://school.skillies.ai";
  const now = new Date();
  return [
    { url: `${base}/`, priority: 1.0, lastModified: now },
    { url: `${base}/courses`, priority: 0.9, lastModified: now },
    { url: `${base}/privacy`, priority: 0.2 },
    { url: `${base}/terms`, priority: 0.2 },
    { url: `${base}/refund`, priority: 0.2 },
    { url: `${base}/data-deletion`, priority: 0.2 },
  ];
}
