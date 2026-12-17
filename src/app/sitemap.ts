import type { MetadataRoute } from "next";
import { CATEGORIES, MENU_ITEMS } from "@/data/menu";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/menu", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/devils-den", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/devils-den/menu", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/devils-den/about", priority: 0.6, changeFrequency: "monthly" as const },
    { path: "/devils-den/contact", priority: 0.6, changeFrequency: "monthly" as const },
    { path: "/offers", priority: 0.6, changeFrequency: "weekly" as const },
  ].map((route) => ({
    url: `${SITE_URL}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const categoryRoutes = CATEGORIES.map((cat) => ({
    url: `${SITE_URL}/menu/${cat.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const dishRoutes = MENU_ITEMS.filter((item) => item.available !== false).map(
    (item) => ({
      url: `${SITE_URL}/menu/${item.category}/${item.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })
  );

  return [...staticRoutes, ...categoryRoutes, ...dishRoutes];
}
