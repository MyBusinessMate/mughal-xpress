import type { Metadata } from "next";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "WOLFI'S DEN | Drinks & More at Mughal Xpress",
  description:
    "Step into WOLFI'S DEN at Mughal Xpress and explore our selection of drinks, coffees and refreshing favourites.",
  path: "/wolfies-den",
});

export default function DevilsDenLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "WOLFI'S DEN", path: "/wolfies-den" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      {children}
    </>
  );
}
