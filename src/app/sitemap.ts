import type { MetadataRoute } from "next";
import { CATEGORIES, MENU_ITEMS } from "@/data/menu";
import { DEVILS_DEN_CATEGORIES } from "@/data/wolfies-den";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/drinks", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/specials", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/blog", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/mughal-xpress", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/menu", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/offers", priority: 0.6, changeFrequency: "weekly" as const },
  ].map((route) => ({
    url: `${SITE_URL}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const drinkCategoryRoutes = DEVILS_DEN_CATEGORIES.map((cat) => ({
    url: `${SITE_URL}/drinks/${cat.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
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

  return [
    ...staticRoutes,
    ...drinkCategoryRoutes,
    ...categoryRoutes,
    ...dishRoutes,
  ];
}
