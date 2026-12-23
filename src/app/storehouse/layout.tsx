import type { Metadata } from "next";
import { StorehouseLayoutClient } from "@/components/storehouse/StorehouseLayoutClient";

export const metadata: Metadata = {
  title: {
    default: "Storehouse | Mughal Xpress & Wolfi's Den Control Centre",
    template: "%s | Storehouse",
  },
  robots: { index: false, follow: false },
};

export default function StorehouseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <StorehouseLayoutClient>{children}</StorehouseLayoutClient>;
}
