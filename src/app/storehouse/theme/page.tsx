"use client";

import React from "react";
import Link from "next/link";
import { useStorehouse } from "@/context/StorehouseContext";

export default function StorehouseThemePage() {
  const { temporaryTheme, resetTemporaryTheme } = useStorehouse();

  return (
    <div className="space-y-6">
      <div className="border-b border-[#EAEAEA] pb-5">
        <h1 className="text-xl font-semibold text-[#111111]">Theme & Colours</h1>
        <p className="mt-1 text-xs text-[#787774]">
          Permanent theme configuration shell. Permanent publishing will be connected in a later phase.
        </p>
      </div>

      <div className="rounded-lg border border-[#EAEAEA] bg-white p-6 space-y-4">
        <h2 className="text-sm font-semibold text-[#111111]">Temporary Colour Editor (/color)</h2>
        <p className="text-xs leading-relaxed text-[#787774]">
          Test three website colours (Text, Background, Highlight/Accent) live over the public website using localStorage.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/color"
            className="rounded-md bg-[#641B2B] px-4 py-2 text-xs font-medium text-white hover:bg-[#4e1421]"
          >
            Open Live Colour Editor (/color)
          </Link>
          {temporaryTheme && (
            <button
              type="button"
              onClick={resetTemporaryTheme}
              className="rounded-md border border-[#EAEAEA] px-4 py-2 text-xs font-medium text-[#2F3437] hover:bg-[#F7F6F3]"
            >
              Restore Original Colours
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
