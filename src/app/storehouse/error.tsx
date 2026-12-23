"use client";

import Link from "next/link";

export default function StorehouseError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[60svh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-xl border border-[#EAEAEA] bg-white p-7 text-center shadow-sm">
        <h1 className="text-lg font-semibold text-[#111111]">
          Something went wrong in Storehouse
        </h1>
        <p className="mt-2 text-xs leading-relaxed text-[#787774]">
          An unexpected error occurred while loading this section. No internal details are
          exposed. Try again or return to the overview dashboard.
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-md bg-[#8B0000] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#6B0000]"
          >
            Try Again
          </button>
          <Link
            href="/storehouse"
            className="rounded-md border border-[#EAEAEA] px-4 py-2 text-xs font-medium text-[#2F3437] hover:bg-[#F7F6F3]"
          >
            Back to Overview
          </Link>
        </div>
      </div>
    </div>
  );
}
