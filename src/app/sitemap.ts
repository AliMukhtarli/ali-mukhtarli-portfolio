import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://alimukhtarli.vercel.app",
      lastModified: new Date(),
    },
  ];
}
