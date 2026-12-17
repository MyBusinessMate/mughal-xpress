import type { Metadata } from "next";
import { StorehouseShell } from "@/components/storehouse/StorehouseShell";

export const metadata: Metadata = {
  title: {
    default: "Storehouse | Mughal Xpress Control Centre",
    template: "%s | Storehouse — Mughal Xpress",
  },
  robots: { index: false, follow: false },
};

export default function StorehouseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <StorehouseShell>{children}</StorehouseShell>;
}
