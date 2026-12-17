"use client";

import React from "react";
import Link from "next/link";
import { X, ArrowRight, Crown } from "lucide-react";
import { usePopups } from "./PopupManager";
import { DISH_IMAGES } from "@/data/assets";

export function FeaturedDishPopup() {
  const { activePopup, closePopup } = usePopups();
  if (activePopup !== "featured_dish") return null;

  return (
    <aside
      aria-label="Featured Dish Recommendation"
      className="fixed right-4 bottom-20 z-[9990] w-[calc(100vw-2rem)] max-w-md rounded-[24px] border border-[#DCC9B8] bg-[#FFF9F0] p-3 text-[#32151D] shadow-[0_20px_50px_rgba(50,21,29,0.2)] sm:right-6 sm:bottom-6 sm:p-4"
    >
      {/* Close Button */}
      <button
        type="button"
        onClick={closePopup}
        aria-label="Close featured dish"
        className="absolute top-2.5 right-2.5 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-[#F2E7D5] text-[#641B2B] transition hover:bg-[#DCC9B8] sm:top-3 sm:right-3 sm:h-8 sm:w-8"
      >
        <X className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
      </button>

      <div className="flex items-center gap-3 sm:gap-4">
        {/* Left Dish Image */}
        <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl bg-[#F2E7D5] sm:h-32 sm:w-32">
          <img
            src={DISH_IMAGES.chicken65Biryani}
            alt="Chicken 65 Biryani"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Right Content */}
        <div className="min-w-0 flex-1 pr-7">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#641B2B] px-2 py-0.5 text-[9px] font-bold tracking-wider text-[#FFF9F0] uppercase sm:px-2.5 sm:py-1 sm:text-[10px]">
            <Crown className="h-2.5 w-2.5 text-[#F2C94C] sm:h-3 sm:w-3" />
            HOUSE FAVOURITE
          </span>

          <h3 className="mt-1 font-display text-base font-extrabold leading-tight text-[#641B2B] sm:mt-2 sm:text-xl">
            Chicken 65 Biryani
          </h3>

          <p className="mt-0.5 text-[11px] leading-snug text-[#765D5D] line-clamp-2 sm:mt-1 sm:text-xs">
            Spicy, aromatic and made to be remembered.
          </p>

          <Link
            href="/menu/biryani/chicken-65-biryani"
            onClick={closePopup}
            className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#641B2B] px-3 py-1 font-display text-[10px] font-bold text-[#FFF9F0] transition hover:bg-[#8E3347] sm:mt-3 sm:px-3.5 sm:py-1.5 sm:text-[11px]"
          >
            Explore Dish <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
          </Link>
        </div>
      </div>
    </aside>
  );
}
