import type { Metadata } from "next";
import {
  buildPageMetadata,
  getBreadcrumbSchema,
  getCollectionPageSchema,
} from "@/lib/seo";
import { CATEGORIES } from "@/data/menu";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Mughal Xpress Food Menu | Discover Your Favourites",
  description:
    "Explore the Mughal Xpress food menu. Discover biryanis, chicken starters, mutton specials, seafood, vegetarian favourites and more.",
  path: "/menu",
});

export default function MenuLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const collectionSchema = getCollectionPageSchema({
    name: "Mughal Xpress Food Menu",
    description:
      "Explore the Mughal Xpress food menu. Discover biryanis, chicken starters, mutton specials, seafood, vegetarian favourites and more.",
    path: "/menu",
    items: CATEGORIES.map((c) => ({
      name: c.name,
      path: `/menu/${c.slug}`,
    })),
  });

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Menu", path: "/menu" },
  ]);

  return (
    <>
      <JsonLd data={collectionSchema} />
      <JsonLd data={breadcrumbSchema} />
      {children}
    </>
  );
}
