"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowRight } from "lucide-react";
import { DISH_IMAGES } from "@/data/assets";
import { usePopups } from "./PopupManager";

export function FeaturedDishPopup() {
  const { activePopup, closePopup } = usePopups();
  const open = activePopup === "featured_dish";

  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          role="dialog"
          aria-label="Featured Dish"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="fixed right-4 bottom-20 z-40 w-[calc(100%-2rem)] max-w-sm overflow-hidden rounded-[20px] border border-[#DCC9B8] bg-[#FFF9F0] p-4 text-[#32151D] shadow-2xl lg:right-6 lg:bottom-6"
        >
          <button
            type="button"
            onClick={closePopup}
            aria-label="Close featured dish"
            className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F2E7D5] text-[#32151D] hover:bg-[#641B2B] hover:text-[#FFF9F0]"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-4">
            <img
              src={DISH_IMAGES.chicken65Biryani}
              alt="Chicken 65 Biryani"
              className="h-20 w-20 shrink-0 rounded-[14px] object-cover"
            />
            <div className="pr-6">
              <span className="font-display text-[10px] font-extrabold tracking-[0.18em] text-[#641B2B] uppercase">
                HOUSE FAVOURITE
              </span>
              <h3 className="mt-0.5 font-display text-base font-extrabold text-[#32151D]">
                CHICKEN 65 BIRYANI
              </h3>
              <p className="mt-0.5 text-xs text-[#765D5D]">
                Spicy, aromatic and made to be remembered.
              </p>
              <Link
                href="/menu/biryani/chicken-65-biryani"
                onClick={closePopup}
                className="mt-2 inline-flex items-center gap-1 font-display text-xs font-extrabold text-[#641B2B] uppercase hover:underline"
              >
                EXPLORE DISH <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
