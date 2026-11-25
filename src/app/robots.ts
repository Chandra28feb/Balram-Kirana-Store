import type { MetadataRoute } from "next";
import { STORE_INFO } from "@/data/store";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${STORE_INFO.siteUrl}/sitemap.xml`,
  };
}
