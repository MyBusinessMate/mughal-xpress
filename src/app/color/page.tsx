"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import HomePage from "@/app/page";
import { useStorehouse } from "@/context/StorehouseContext";
import type { TemporaryThemeColors } from "@/lib/storehouse/types";
import { ConfirmModal } from "@/components/storehouse/ConfirmModal";

const DEFAULT_COLORS: TemporaryThemeColors = {
  text: "#000000",
  background: "#EDE0CB",
  accent: "#F30805",
};

// Exact 12 palettes from colors.md
const COLOR_PRESETS: { name: string; colors: TemporaryThemeColors }[] = [
  { name: "Palette 1", colors: { text: "#343A25", background: "#F0E5D0", accent: "#B58A45" } },
  { name: "Palette 2", colors: { text: "#354B36", background: "#F4EEDC", accent: "#C7A85B" } },
  { name: "Palette 3", colors: { text: "#F4E6CB", background: "#202C3B", accent: "#E49A36" } },
  { name: "Palette 4", colors: { text: "#743E2D", background: "#EAE9D9", accent: "#899477" } },
  { name: "Palette 5", colors: { text: "#49234B", background: "#FFF0E5", accent: "#F18D70" } },
  { name: "Palette 6", colors: { text: "#242820", background: "#F2EDE1", accent: "#B6C96B" } },
  { name: "Palette 7", colors: { text: "#29231F", background: "#FFF5DF", accent: "#F2C94C" } },
  { name: "Palette 8", colors: { text: "#183D32", background: "#F8F6ED", accent: "#E5A84B" } },
  { name: "Palette 9", colors: { text: "#233D91", background: "#F7F7F2", accent: "#F2A65A" } },
  { name: "Palette 10", colors: { text: "#202522", background: "#F4F7F0", accent: "#A9C9A4" } },
  { name: "Palette 11", colors: { text: "#343344", background: "#F3F0F7", accent: "#A995D5" } },
  { name: "Palette 12", colors: { text: "#39243D", background: "#FAF0EE", accent: "#C75B79" } },
];

const HEX_RE = /^#[0-9A-Fa-f]{6}$/;

export default function ColorEditorOverlayPage() {
  const router = useRouter();
  const { temporaryTheme, applyTemporaryTheme, resetTemporaryTheme, showToast } =
    useStorehouse();

  const [colors, setColors] = useState<TemporaryThemeColors>(
    temporaryTheme ?? DEFAULT_COLORS
  );
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    showToast("Temporary Colour Editor opened.", "info");
  }, [showToast]);

  const updateField = (key: keyof TemporaryThemeColors, value: string) => {
    const next = { ...colors, [key]: value };
    setColors(next);
    if (HEX_RE.test(value)) {
      applyTemporaryTheme(next, false);
    }
  };

  const handleSave = () => {
    if (
      !HEX_RE.test(colors.text) ||
      !HEX_RE.test(colors.background) ||
      !HEX_RE.test(colors.accent)
    ) {
      showToast("Please enter valid 6-digit hex colours (e.g. #F30805).", "error");
      return;
    }
    applyTemporaryTheme(colors, true);
  };

  const handleClose = () => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  };

  return (
    <div
      className="relative min-h-screen"
      style={{
        backgroundColor: HEX_RE.test(colors.background) ? colors.background : undefined,
        color: HEX_RE.test(colors.text) ? colors.text : undefined,
      }}
    >
      {/* Underlying Website */}
      <div className="pointer-events-auto">
        <HomePage />
      </div>

      {/* Floating Colour Editor Panel */}
      <aside
        aria-label="Website Colour Editor"
        className="fixed right-4 bottom-4 z-[9980] w-[calc(100vw-2rem)] max-w-sm rounded-xl border border-[#EAEAEA] bg-white p-5 text-[#2F3437] shadow-lg sm:right-6 sm:bottom-6"
      >
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="inline-block rounded-full bg-[#FBF3DB] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#956400]">
              Temporary Theme Preview
            </span>
            <h1 className="mt-1.5 text-base font-semibold text-[#111111]">
              Website Colour Editor
            </h1>
            <p className="mt-0.5 text-[11px] text-[#787774]">
              Test your website colours live. Saved locally in this browser only.
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="rounded border border-[#EAEAEA] px-2 py-1 text-xs hover:bg-[#F7F6F3]"
            aria-label="Close Editor"
          >
            ✕
          </button>
        </div>

        {/* 3 Colour Fields */}
        <div className="mt-4 space-y-3">
          {(
            [
              { key: "text", label: "1. Text" },
              { key: "background", label: "2. Background" },
              { key: "accent", label: "3. Highlight / Accent" },
            ] as const
          ).map(({ key, label }) => (
            <div key={key} className="flex items-center justify-between gap-3">
              <label className="text-xs font-medium text-[#111111]">{label}</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={HEX_RE.test(colors[key]) ? colors[key] : "#000000"}
                  onChange={(e) => updateField(key, e.target.value.toUpperCase())}
                  className="h-7 w-8 cursor-pointer rounded border border-[#EAEAEA]"
                />
                <input
                  type="text"
                  value={colors[key]}
                  onChange={(e) => updateField(key, e.target.value)}
                  className="w-24 rounded border border-[#EAEAEA] px-2 py-1 font-mono text-xs"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Presets from colors.md */}
        <div className="mt-4">
          <div className="text-[11px] font-medium text-[#787774]">
            Presets (colors.md)
          </div>
          <div className="mt-2 grid grid-cols-6 gap-1.5">
            {COLOR_PRESETS.map((preset) => (
              <button
                key={preset.name}
                type="button"
                title={preset.name}
                onClick={() => {
                  setColors(preset.colors);
                  applyTemporaryTheme(preset.colors, false);
                }}
                className="flex h-7 items-center justify-center overflow-hidden rounded border border-[#EAEAEA]"
                style={{ backgroundColor: preset.colors.background }}
              >
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: preset.colors.accent }}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleSave}
            className="flex-1 rounded-md bg-[#F30805] px-3 py-2 text-xs font-medium text-white hover:bg-[#4e1421]"
          >
            Save Theme
          </button>
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="rounded-md border border-[#EAEAEA] px-3 py-2 text-xs font-medium hover:bg-[#F7F6F3]"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={handleClose}
            className="rounded-md border border-[#EAEAEA] px-3 py-2 text-xs font-medium hover:bg-[#F7F6F3]"
          >
            Close
          </button>
        </div>
      </aside>

      <ConfirmModal
        open={confirmReset}
        title="Restore Original Colours"
        description="Reset the temporary theme and restore Mughal Xpress's original brand colours?"
        confirmLabel="Restore"
        destructive={false}
        onConfirm={() => {
          setColors(DEFAULT_COLORS);
          resetTemporaryTheme();
          setConfirmReset(false);
        }}
        onCancel={() => setConfirmReset(false)}
      />
    </div>
  );
}
