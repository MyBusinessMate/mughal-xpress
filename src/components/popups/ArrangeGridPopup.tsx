"use client";

import React, { useEffect, useRef } from "react";
import { X, ArrowRight } from "lucide-react";
import { usePopups } from "./PopupManager";
import { DISH_IMAGES } from "@/data/assets";

export function ArrangeGridPopup() {
  const { activePopup, closePopup } = usePopups();
  const isOpen = activePopup === "arrange_grid";
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isOpen) {
      closeBtnRef.current?.focus();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handlePlay = () => {
    closePopup();
    const el = document.getElementById("arrange-grid");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      className="fixed inset-0 z-[9995] flex items-center justify-center bg-[#000000]/55 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="arrange-grid-popup-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closePopup();
      }}
    >
      <div className="relative w-full max-w-2xl overflow-hidden rounded-[28px] border border-[#D4AF37] bg-[#F6EFE3] text-[#000000] shadow-[0_28px_70px_rgba(50,21,29,0.28)]">
        {/* Close Button */}
        <button
          ref={closeBtnRef}
          type="button"
          onClick={() => closePopup()}
          aria-label="Close puzzle promotion"
          className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37] bg-[#F6EFE3]/90 text-[#F30805] transition hover:bg-[#EDE0CB]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Bottom-right subtle beige wave */}
        <svg
          aria-hidden="true"
          viewBox="0 0 220 90"
          className="pointer-events-none absolute right-0 bottom-0 h-20 w-48 text-[#EDE0CB]"
          fill="currentColor"
        >
          <path d="M220,90 L0,90 C60,70 130,20 220,0 Z" />
        </svg>

        <div className="grid sm:grid-cols-12">
          {/* Left Curved Burgundy Visual Panel */}
          <div className="relative flex items-center justify-center overflow-hidden bg-[#F30805] px-6 py-8 sm:col-span-5 sm:py-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 -bottom-10 hidden w-20 rounded-l-[100%] bg-[#F6EFE3] sm:block"
            />
            <div className="relative z-10 h-44 w-44 overflow-hidden rounded-full border-4 border-[#F6EFE3]/20 shadow-xl sm:h-52 sm:w-52">
              <img
                src={DISH_IMAGES.chicken65Biryani}
                alt="Chicken 65 Biryani"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Right Editorial Content */}
          <div className="relative z-10 flex flex-col items-center justify-center px-6 py-8 text-center sm:col-span-7 sm:px-10 sm:py-12">
            {/* Puzzle Icon with flanking rules */}
            <div className="flex items-center gap-3 text-[#F30805]">
              <span className="h-[1px] w-8 bg-[#F30805]/40" />
              <svg
                className="h-7 w-7"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <path d="M4 7h4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v4H4V7z" />
                <path
                  d="M12 7h4v4a2 2 0 1 1 0 4v4h-4"
                  fill="currentColor"
                  fillOpacity="0.18"
                />
              </svg>
              <span className="h-[1px] w-8 bg-[#F30805]/40" />
            </div>

            <h2
              id="arrange-grid-popup-title"
              className="mt-4 font-display text-2xl font-extrabold leading-tight tracking-tight text-[#F30805] sm:text-3xl"
            >
              Think You Can Handle the Craving?
            </h2>

            <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-[#765D5D]">
              Solve the food puzzle and unlock a little surprise.
            </p>

            <button
              type="button"
              onClick={handlePlay}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#F30805] px-7 py-3.5 font-display text-xs font-extrabold tracking-wider text-[#F6EFE3] uppercase transition hover:bg-[#C90603]"
            >
              LET&apos;S PLAY <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
