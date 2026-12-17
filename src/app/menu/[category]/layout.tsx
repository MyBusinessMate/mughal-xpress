import type { Metadata } from "next";
import { CATEGORIES, MENU_ITEMS } from "@/data/menu";
import {
  buildPageMetadata,
  getBreadcrumbSchema,
  getCollectionPageSchema,
} from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);
  const categoryName = category?.name ?? "Menu";

  return buildPageMetadata({
    title: `${categoryName} Menu | Mughal Xpress`,
    description: `Discover the ${categoryName} collection at Mughal Xpress. Explore individual dishes, ingredients and available ordering options.`,
    path: `/menu/${slug}`,
    image: category?.image,
  });
}

export default async function CategoryLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);
  const categoryName = category?.name ?? "Menu";
  const categoryItems = MENU_ITEMS.filter((item) => item.category === slug);

  const collectionSchema = getCollectionPageSchema({
    name: `${categoryName} Menu | Mughal Xpress`,
    description: `Discover the ${categoryName} collection at Mughal Xpress. Explore individual dishes, ingredients and available ordering options.`,
    path: `/menu/${slug}`,
    items: categoryItems.map((item) => ({
      name: item.name,
      path: `/menu/${slug}/${item.slug}`,
    })),
  });

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Menu", path: "/menu" },
    { name: categoryName, path: `/menu/${slug}` },
  ]);

  return (
    <>
      <JsonLd data={collectionSchema} />
      <JsonLd data={breadcrumbSchema} />
      {children}
    </>
  );
}
