import type { MetadataRoute } from "next";
import { STORE_INFO } from "@/data/store";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: STORE_INFO.siteUrl,
      lastModified: new Date("2026-12-03"),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
