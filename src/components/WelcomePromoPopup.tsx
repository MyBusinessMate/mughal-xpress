"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, Sparkles, ArrowRight } from "lucide-react";
import { DISH_IMAGES } from "@/data/assets";

const SESSION_KEY = "mughal_xpress_welcome_popup_dismissed";

export function WelcomePromoPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY)) return;
    } catch {
      // Ignore storage errors
    }

    const timer = setTimeout(() => {
      setOpen(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const dismiss = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mughal Xpress Welcome"
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={dismiss}
            className="fixed inset-0 bg-[#32151D]/65 backdrop-blur-xs"
          />

          {/* Responsive Card (Slides up from bottom on mobile, centered modal on desktop) */}
          <motion.div
            initial={{ y: "100%", opacity: 0.9 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0.9 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full overflow-hidden rounded-t-[28px] bg-[#641B2B] p-6 text-center text-[#FFF9F0] shadow-2xl pb-safe sm:max-w-md sm:rounded-[28px] sm:p-8"
          >
            <button
              type="button"
              onClick={dismiss}
              aria-label="Close popup"
              className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#3D101C] text-[#FFF9F0] transition hover:bg-[#8E3347]"
            >
              <X className="h-4 w-4" />
            </button>

            <h3 className="mt-2 font-display text-3xl font-black tracking-tight uppercase sm:text-4xl">
              GOOD FOOD. GREAT MOOD.
            </h3>

            <p className="mx-auto mt-2 max-w-xs text-xs text-[#F2E7D5]/90 sm:text-sm">
              From legendary Hyderabadi biryanis to char-grilled starters, your next favourite
              meal is waiting.
            </p>

            <div className="mx-auto my-5 h-44 w-44 overflow-hidden rounded-full border-4 border-[#FFF9F0] shadow-xl sm:h-48 sm:w-48">
              <img
                src={DISH_IMAGES.chicken65Biryani}
                alt="Chicken 65 Biryani"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col gap-2.5">
              <Link
                href="/menu"
                onClick={dismiss}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FFF9F0] px-6 py-3.5 font-display text-xs font-extrabold tracking-wider text-[#641B2B] uppercase transition hover:bg-[#F2E7D5]"
              >
                EXPLORE THE MENU <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/offers"
                onClick={dismiss}
                className="text-xs font-bold text-[#DCC9B8] underline hover:text-[#FFF9F0]"
              >
                Play Arrange The Grid for Rewards
              </Link>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
