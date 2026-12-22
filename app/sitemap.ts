import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: Array<{
    path: string;
    changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;
    priority: number;
  }> = [
    {
      path: "/",
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      path: "/about-us",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      path: "/services/digital",
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      path: "/services/e-commerce",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      path: "/services/marketplace",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      path: "/services/media",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      path: "/services/performance-marketing",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      path: "/services/production",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      path: "/services/webapp",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      path: "/services/whatsapp-marketing",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      path: "/careers",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      path: "/lets-connect",
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      path: "/privacy-policy",
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      path: "/t-and-c",
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];

  return routes.map(({ path, ...route }) => ({
    url: path === "/" ? SITE_URL : new URL(path, SITE_URL).toString(),
    ...route,
  }));
}
