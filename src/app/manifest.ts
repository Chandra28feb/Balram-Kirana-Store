import type { MetadataRoute } from "next";
import { STORE_INFO } from "@/data/store";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: STORE_INFO.fullName,
    short_name: STORE_INFO.fullName,
    description: `${STORE_INFO.tagline} — ${STORE_INFO.shortAddress}`,
    start_url: "/",
    display: "standalone",
    background_color: "#faf7f0",
    theme_color: "#124822",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
