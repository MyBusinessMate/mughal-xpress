import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Saved Dishes | Mughal Xpress",
  description: "Your saved dishes at Mughal Xpress.",
  path: "/saved",
  noIndex: true,
});

export default function SavedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
