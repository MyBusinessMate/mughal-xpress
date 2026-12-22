import type { Metadata } from "next";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Mughal Xpress | Explore Biryani & Indian Food",
  description:
    "Explore the Mughal Xpress menu featuring biryani, chicken starters, mutton specials, seafood, vegetarian favourites and more.",
  path: "/mughal-xpress",
});

export default function MughalXpressLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "WOLFI'S Den", path: "/" },
          { name: "Mughal Xpress", path: "/mughal-xpress" },
        ])}
      />
      {children}
    </>
  );
}
