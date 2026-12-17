import type { Metadata } from "next";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Devil's Den | Drinks & More at Mughal Xpress",
  description:
    "Step into Devil's Den at Mughal Xpress and explore our selection of drinks, coffees and refreshing favourites.",
  path: "/devils-den",
});

export default function DevilsDenLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Devil's Den", path: "/devils-den" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      {children}
    </>
  );
}
