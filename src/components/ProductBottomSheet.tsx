"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, Minus, Plus, ExternalLink } from "lucide-react";
import { DishItem } from "@/data/menu";
import { SITE_CONFIG } from "@/data/site-config";
import { VegIndicator } from "./ProductCard";

export function ProductBottomSheet({
  dish,
  onClose,
}: {
  dish: DishItem | null;
  onClose: () => void;
}) {
  const [portionIdx, setPortionIdx] = useState(0);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setPortionIdx(0);
    setQty(1);
  }, [dish]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (dish) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [dish, onClose]);

  if (!dish) return null;

  const unitPrice = dish.portions ? dish.portions[portionIdx].price : dish.price;
  const totalPrice = unitPrice * qty;
  const hasExternalLinks =
    Boolean(SITE_CONFIG.ordering.swiggyUrl) || Boolean(SITE_CONFIG.ordering.zomatoUrl);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#32151D]/60 backdrop-blur-xs"
        />

        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={dish.name}
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ duration: 0.24, ease: "easeOut" }}
          className="relative z-10 flex max-h-[88vh] w-full max-w-lg flex-col overflow-hidden rounded-t-[28px] bg-[#FFF9F0] text-[#32151D] shadow-2xl sm:rounded-[28px]"
        >
          <div className="relative aspect-[16/10] w-full shrink-0 bg-[#F2E7D5]">
            <img src={dish.image} alt={dish.name} className="h-full w-full object-cover" />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF9F0]/90 text-[#32151D] shadow"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <VegIndicator isVeg={dish.isVeg} />
              <span className="text-xs font-bold tracking-wider text-[#765D5D] uppercase">
                {dish.categoryLabel}
              </span>
            </div>

            <h3 className="mt-2 font-display text-2xl font-extrabold text-[#32151D]">
              {dish.name}
            </h3>

            {dish.tagline && <p className="mt-1 text-sm text-[#765D5D]">{dish.tagline}</p>}

            {dish.portions && (
              <div className="mt-5">
                <p className="text-xs font-bold tracking-wider text-[#765D5D] uppercase">
                  Select Portion
                </p>
                <div className="mt-2 grid grid-cols-2 gap-3">
                  {dish.portions.map((p, idx) => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => setPortionIdx(idx)}
                      className={`flex items-center justify-between rounded-[12px] border px-4 py-3 text-sm font-bold transition ${
                        portionIdx === idx
                          ? "border-[#641B2B] bg-[#641B2B] text-[#FFF9F0]"
                          : "border-[#DCC9B8] bg-[#F2E7D5] text-[#32151D]"
                      }`}
                    >
                      <span>{p.label}</span>
                      <span>₹{p.price}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-5 flex items-center justify-between rounded-[12px] border border-[#DCC9B8] bg-[#F2E7D5]/60 px-4 py-3">
              <span className="text-sm font-bold text-[#32151D]">Quantity</span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DCC9B8] bg-[#FFF9F0] text-[#32151D]"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-6 text-center font-display text-sm font-extrabold">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DCC9B8] bg-[#FFF9F0] text-[#32151D]"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-[#DCC9B8] bg-[#FFF9F0] px-5 pt-3 pb-safe sm:px-6 sm:pb-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold text-[#765D5D] uppercase">Estimated Total</p>
                <p className="font-display text-xl font-extrabold text-[#641B2B]">₹{totalPrice}</p>
              </div>

              {hasExternalLinks ? (
                <a
                  href={SITE_CONFIG.ordering.swiggyUrl || SITE_CONFIG.ordering.zomatoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#641B2B] px-6 py-3 font-display text-xs font-bold tracking-wider text-[#FFF9F0] uppercase hover:bg-[#8E3347]"
                >
                  Order Online <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <Link
                  href={`/menu/${dish.category}/${dish.slug}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-full bg-[#641B2B] px-6 py-3 font-display text-xs font-bold tracking-wider text-[#FFF9F0] uppercase hover:bg-[#8E3347]"
                >
                  View Dish Details
                </Link>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
