"use client";

import { usePathname } from "next/navigation";
import { AuthProvider } from "@/context/AuthContext";
import { AuthGuard } from "@/components/storehouse/AuthGuard";
import { StorehouseShell } from "@/components/storehouse/StorehouseShell";

export function StorehouseLayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isLoginRoute = pathname?.startsWith("/storehouse/login");

  return (
    <AuthProvider>
      {isLoginRoute ? (
        children
      ) : (
        <AuthGuard>
          <StorehouseShell>{children}</StorehouseShell>
        </AuthGuard>
      )}
    </AuthProvider>
  );
}
