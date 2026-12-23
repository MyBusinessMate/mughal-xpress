"use client";

import React, { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

/** Validates internal Storehouse redirect paths to prevent open redirects. */
export function getSafeNextPath(raw: string | null | undefined): string {
  if (!raw) return "/storehouse";
  let decoded = raw;
  try {
    decoded = decodeURIComponent(raw);
  } catch {
    return "/storehouse";
  }
  if (!decoded.startsWith("/")) return "/storehouse";
  if (decoded.startsWith("//") || decoded.includes("\\")) return "/storehouse";
  if (decoded.startsWith("/storehouse/login")) return "/storehouse";
  if (decoded.startsWith("/storehouse") || decoded === "/color") return decoded;
  return "/storehouse";
}

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const { user, profile, loading, configured, error, signOut } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (!loading && configured && !user) {
      const next = getSafeNextPath(pathname);
      router.replace(`/storehouse/login?next=${encodeURIComponent(next)}`);
    }
  }, [loading, configured, user, pathname, router]);

  // 1. Loading state — never flash admin UI
  if (loading) {
    return (
      <div className="flex min-h-[100svh] flex-col items-center justify-center bg-[#F7F6F3] px-4">
        <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#EAEAEA] border-t-[#8B0000]" />
        <p className="mt-4 text-xs font-medium text-[#787774]">
          Verifying Storehouse session...
        </p>
      </div>
    );
  }

  // 2. Firebase environment variables missing
  if (!configured) {
    return (
      <div className="flex min-h-[100svh] items-center justify-center bg-[#F7F6F3] px-4">
        <div className="w-full max-w-md rounded-xl border border-[#D4AF37]/60 bg-white p-7 text-center shadow-sm">
          <h1 className="text-lg font-semibold text-[#111111]">
            Firebase Configuration Required
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-[#787774]">
            Add the required <code>NEXT_PUBLIC_FIREBASE_*</code> variables to{" "}
            <code>.env.local</code> (or your hosting environment) and restart the server
            before accessing Storehouse.
          </p>
        </div>
      </div>
    );
  }

  // 3. Unauthenticated — redirecting to /storehouse/login
  if (!user) {
    return (
      <div className="flex min-h-[100svh] flex-col items-center justify-center bg-[#F7F6F3] px-4">
        <p className="text-xs font-medium text-[#787774]">Redirecting to sign in...</p>
      </div>
    );
  }

  // 4. Signed in, but no storehouseUsers/{uid} profile or error loading it
  if (!profile) {
    return (
      <div className="flex min-h-[100svh] items-center justify-center bg-[#F7F6F3] px-4">
        <div className="w-full max-w-md rounded-xl border border-[#EAEAEA] bg-white p-7 text-center shadow-sm">
          <h1 className="text-lg font-semibold text-[#111111]">Access Not Provisioned</h1>
          <p className="mt-2 text-xs leading-relaxed text-[#787774]">
            Your account (<strong>{user.email}</strong>) is signed in, but no active{" "}
            <code>storehouseUsers</code> profile was found for this UID. Contact a Super
            Admin to grant access.
          </p>
          {error && (
            <p className="mt-3 rounded-md bg-[#FDEBEC] px-3 py-2 text-xs text-[#9F2F2D]">
              {error}
            </p>
          )}
          <button
            type="button"
            onClick={() => signOut()}
            className="mt-5 inline-flex items-center justify-center rounded-md bg-[#8B0000] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#6B0000]"
          >
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  // 5. Inactive / disabled Storehouse profile
  if (!profile.isActive) {
    return (
      <div className="flex min-h-[100svh] items-center justify-center bg-[#F7F6F3] px-4">
        <div className="w-full max-w-md rounded-xl border border-[#EAEAEA] bg-white p-7 text-center shadow-sm">
          <h1 className="text-lg font-semibold text-[#111111]">Account Disabled</h1>
          <p className="mt-2 text-xs leading-relaxed text-[#787774]">
            Your Storehouse account has been disabled. Contact a Super Admin if you need
            access restored.
          </p>
          <button
            type="button"
            onClick={() => signOut()}
            className="mt-5 inline-flex items-center justify-center rounded-md bg-[#8B0000] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#6B0000]"
          >
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  // 6. Authorized!
  return <>{children}</>;
}
