"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, Sparkles } from "lucide-react";
import { usePopups } from "./PopupManager";

export function ArrangeGridPopup() {
  const { activePopup, closePopup } = usePopups();
  const open = activePopup === "arrange_grid";

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Arrange the Grid Game"
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closePopup}
            className="fixed inset-0 bg-[#32151D]/65 backdrop-blur-xs"
          />

          <motion.div
            initial={{ y: 40, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="relative z-10 w-full max-w-md rounded-t-[24px] bg-[#641B2B] p-6 text-center text-[#FFF9F0] shadow-2xl pb-safe sm:rounded-[24px] sm:p-8"
          >
            <button
              type="button"
              onClick={closePopup}
              aria-label="Close game promotion"
              className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#3D101C] text-[#FFF9F0]"
            >
              <X className="h-4 w-4" />
            </button>

            <Sparkles className="mx-auto h-7 w-7 text-[#F2E7D5]" />
            <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
              THINK YOU CAN HANDLE THE CRAVING?
            </h2>
            <p className="mt-2 text-sm text-[#F2E7D5]/90">
              Solve the food puzzle and unlock a little surprise.
            </p>

            <Link
              href="/offers"
              onClick={closePopup}
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-[#FFF9F0] px-6 py-3.5 font-display text-xs font-extrabold tracking-wider text-[#641B2B] uppercase transition hover:bg-[#F2E7D5]"
            >
              LET&apos;S PLAY
            </Link>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
