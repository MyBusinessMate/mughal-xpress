"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X, ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";
import { usePopups } from "./PopupManager";

export function DeliveryPartnerPopup() {
  const { activePopup, closePopup, markDeliveryInteracted } = usePopups();
  const open = activePopup === "delivery";
  const { swiggyUrl, zomatoUrl } = SITE_CONFIG.ordering;

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Choose Delivery Partner"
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
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="relative z-10 w-full max-w-md rounded-t-[24px] border border-[#DCC9B8] bg-[#FFF9F0] p-6 text-center text-[#32151D] shadow-2xl pb-safe sm:rounded-[24px]"
          >
            <button
              type="button"
              onClick={closePopup}
              aria-label="Close delivery partner modal"
              className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#3D101C] text-[#FFF9F0]"
            >
              <X className="h-4 w-4" />
            </button>

            <h2 className="font-display text-2xl font-extrabold text-[#641B2B]">
              HOW WOULD YOU LIKE TO ORDER?
            </h2>
            <p className="mt-1.5 text-sm text-[#765D5D]">
              Choose your preferred delivery partner.
            </p>

            <div className="mt-6 space-y-3">
              {swiggyUrl ? (
                <a
                  href={swiggyUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={markDeliveryInteracted}
                  className="flex w-full items-center justify-between rounded-[16px] bg-[#FC8019] px-5 py-4 font-display text-sm font-extrabold text-white uppercase shadow transition hover:opacity-95"
                >
                  <span>ORDER THROUGH SWIGGY</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              ) : (
                <div className="rounded-[16px] border border-dashed border-[#FC8019]/50 bg-[#FC8019]/10 px-5 py-3.5 text-xs font-bold text-[#32151D]">
                  SWIGGY — Destination URL not yet configured
                </div>
              )}

              {zomatoUrl ? (
                <a
                  href={zomatoUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={markDeliveryInteracted}
                  className="flex w-full items-center justify-between rounded-[16px] bg-[#E23744] px-5 py-4 font-display text-sm font-extrabold text-white uppercase shadow transition hover:opacity-95"
                >
                  <span>ORDER THROUGH ZOMATO</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              ) : (
                <div className="rounded-[16px] border border-dashed border-[#E23744]/50 bg-[#E23744]/10 px-5 py-3.5 text-xs font-bold text-[#32151D]">
                  ZOMATO — Destination URL not yet configured
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
