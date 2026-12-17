"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, ExternalLink, ArrowRight } from "lucide-react";
import { DISH_IMAGES } from "@/data/assets";
import { SITE_CONFIG } from "@/data/site-config";
import { usePopups } from "./PopupManager";

export function WelcomePopup() {
  const { activePopup, closePopup, markDeliveryInteracted } = usePopups();
  const open = activePopup === "welcome";

  const { swiggyUrl, zomatoUrl } = SITE_CONFIG.ordering;

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Welcome to Mughal Xpress"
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
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="relative z-10 w-full max-w-md overflow-hidden rounded-t-[24px] border border-[#DCC9B8] bg-[#FFF9F0] text-[#32151D] shadow-2xl pb-safe sm:rounded-[24px]"
          >
            <button
              type="button"
              onClick={closePopup}
              aria-label="Close welcome popup"
              className="absolute top-3 right-3 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#3D101C] text-[#FFF9F0] shadow transition hover:bg-[#641B2B]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="aspect-[16/10] w-full bg-[#F2E7D5]">
              <img
                src={DISH_IMAGES.chicken65Biryani}
                alt="Chicken 65 Biryani"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6 text-center">
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#641B2B] sm:text-3xl">
                WELCOME TO THE HOUSE OF CRAVINGS.
              </h2>
              <p className="mt-2 text-sm text-[#765D5D]">
                Your next favourite meal is waiting.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                {swiggyUrl ? (
                  <a
                    href={swiggyUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={markDeliveryInteracted}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#FC8019] px-4 py-3 font-display text-[11px] font-extrabold tracking-wider text-white uppercase"
                  >
                    ORDER ON SWIGGY <ExternalLink className="h-3 w-3" />
                  </a>
                ) : (
                  <Link
                    href="/menu"
                    onClick={closePopup}
                    className="inline-flex items-center justify-center rounded-full bg-[#FC8019] px-4 py-3 font-display text-[11px] font-extrabold tracking-wider text-white uppercase"
                  >
                    SWIGGY
                  </Link>
                )}

                {zomatoUrl ? (
                  <a
                    href={zomatoUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={markDeliveryInteracted}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#E23744] px-4 py-3 font-display text-[11px] font-extrabold tracking-wider text-white uppercase"
                  >
                    ORDER ON ZOMATO <ExternalLink className="h-3 w-3" />
                  </a>
                ) : (
                  <Link
                    href="/menu"
                    onClick={closePopup}
                    className="inline-flex items-center justify-center rounded-full bg-[#E23744] px-4 py-3 font-display text-[11px] font-extrabold tracking-wider text-white uppercase"
                  >
                    ZOMATO
                  </Link>
                )}
              </div>

              <Link
                href="/menu"
                onClick={closePopup}
                className="mt-4 inline-flex items-center gap-1 font-display text-xs font-extrabold tracking-wider text-[#641B2B] uppercase hover:underline"
              >
                EXPLORE THE MENU <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
