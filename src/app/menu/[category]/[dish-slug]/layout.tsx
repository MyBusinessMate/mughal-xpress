import type { Metadata } from "next";
import { CATEGORIES, MENU_ITEMS } from "@/data/menu";
import {
  buildPageMetadata,
  getBreadcrumbSchema,
  getMenuItemSchema,
} from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; "dish-slug": string }>;
}): Promise<Metadata> {
  const { category: categorySlug, "dish-slug": dishSlug } = await params;
  const dish = MENU_ITEMS.find((item) => item.slug === dishSlug);
  const dishName = dish?.name ?? "Dish";

  return buildPageMetadata({
    title: `${dishName} | Mughal Xpress`,
    description: `Explore ${dishName}, view its dish details and discover available ordering options at Mughal Xpress.`,
    path: `/menu/${categorySlug}/${dishSlug}`,
    image: dish?.image,
  });
}

export default async function DishLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ category: string; "dish-slug": string }>;
}) {
  const { category: categorySlug, "dish-slug": dishSlug } = await params;
  const dish = MENU_ITEMS.find((item) => item.slug === dishSlug);
  const category = CATEGORIES.find((c) => c.slug === categorySlug);
  const categoryName = category?.name ?? "Menu";
  const dishName = dish?.name ?? "Dish";
  const path = `/menu/${categorySlug}/${dishSlug}`;

  const menuItemSchema = dish
    ? getMenuItemSchema({
        name: dish.name,
        description: dish.tagline ?? dish.name,
        image: dish.image,
        path,
        categoryName,
      })
    : null;

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Menu", path: "/menu" },
    { name: categoryName, path: `/menu/${categorySlug}` },
    { name: dishName, path },
  ]);

  return (
    <>
      <JsonLd data={menuItemSchema} />
      <JsonLd data={breadcrumbSchema} />
      {children}
    </>
  );
}
