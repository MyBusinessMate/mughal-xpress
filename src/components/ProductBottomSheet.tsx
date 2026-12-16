"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, Minus, Plus, ExternalLink, Heart, Share2 } from "lucide-react";
import { DishItem } from "@/data/menu";
import { SITE_CONFIG } from "@/data/site-config";
import { useSaved } from "@/context/SavedContext";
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
  const { isSaved, toggleSave } = useSaved();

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

  const saved = isSaved(dish.id);
  const unitPrice = dish.portions ? dish.portions[portionIdx].price : dish.price;
  const totalPrice = unitPrice * qty;
  const hasExternalLinks =
    Boolean(SITE_CONFIG.ordering.swiggyUrl) || Boolean(SITE_CONFIG.ordering.zomatoUrl);

  const handleShare = () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      navigator.share({
        title: dish.name,
        url: `${window.location.origin}/menu/${dish.category}/${dish.slug}`,
      }).catch(() => {});
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-end sm:justify-center sm:p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#32151D]/65 backdrop-blur-xs"
        />

        {/* Floating Close Button Above Sheet */}
        <motion.button
          type="button"
          onClick={onClose}
          aria-label="Close"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="relative z-20 mb-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#32151D] text-[#FFF9F0] shadow-xl transition hover:bg-[#641B2B]"
        >
          <X className="h-5 w-5" />
        </motion.button>

        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={dish.name}
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ duration: 0.24, ease: "easeOut" }}
          className="relative z-10 flex max-h-[82vh] w-full max-w-lg flex-col overflow-hidden rounded-t-[28px] bg-[#F2E7D5] text-[#32151D] shadow-2xl sm:rounded-[28px]"
        >
          <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
            {/* Layered Dish Hero Card */}
            <div className="overflow-hidden rounded-[20px] border border-[#DCC9B8] bg-[#FFF9F0] p-3 shadow-sm">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-[14px] bg-[#F2E7D5]">
                <img src={dish.image} alt={dish.name} className="h-full w-full object-cover" />
              </div>

              <div className="mt-3 flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <VegIndicator isVeg={dish.isVeg} />
                    <span className="text-[11px] font-bold tracking-wider text-[#765D5D] uppercase">
                      {dish.categoryLabel}
                    </span>
                  </div>
                  <h3 className="mt-1 font-display text-xl font-extrabold text-[#32151D]">
                    {dish.name}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleSave(dish.id)}
                    aria-label={saved ? "Remove from saved" : "Save dish"}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DCC9B8] bg-[#FFF9F0] text-[#641B2B]"
                  >
                    <Heart className={`h-4 w-4 ${saved ? "fill-[#641B2B]" : ""}`} />
                  </button>
                  <button
                    type="button"
                    onClick={handleShare}
                    aria-label="Share dish"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DCC9B8] bg-[#FFF9F0] text-[#32151D]"
                  >
                    <Share2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {dish.tagline && (
                <p className="mt-1.5 text-xs leading-relaxed text-[#765D5D]">{dish.tagline}</p>
              )}
            </div>

            {/* Layered Portion Selection Card (Radio Rows) */}
            {dish.portions && (
              <div className="rounded-[20px] border border-[#DCC9B8] bg-[#FFF9F0] p-4 shadow-sm">
                <p className="font-display text-sm font-extrabold text-[#32151D]">
                  Portion Size
                </p>
                <p className="text-[11px] text-[#765D5D]">Required • Select any 1 option</p>

                <div className="mt-3 divide-y divide-[#DCC9B8]/60">
                  {dish.portions.map((p, idx) => {
                    const selected = portionIdx === idx;
                    return (
                      <button
                        key={p.label}
                        type="button"
                        onClick={() => setPortionIdx(idx)}
                        className="flex w-full items-center justify-between py-3 text-left"
                      >
                        <span className="font-display text-sm font-bold text-[#32151D]">
                          {p.label}
                        </span>
                        <div className="flex items-center gap-3">
                          <span className="font-display text-sm font-extrabold text-[#641B2B]">
                            ₹{p.price}
                          </span>
                          <span
                            className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                              selected ? "border-[#641B2B]" : "border-[#DCC9B8]"
                            }`}
                          >
                            {selected && (
                              <span className="h-2.5 w-2.5 rounded-full bg-[#641B2B]" />
                            )}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Sticky Bottom Action Bar */}
          <div className="border-t border-[#DCC9B8] bg-[#FFF9F0] px-4 pt-3 pb-safe sm:px-5 sm:pb-4">
            <div className="flex items-center gap-3">
              {/* Quantity Stepper */}
              <div className="flex items-center gap-2 rounded-[14px] border border-[#641B2B]/30 bg-[#FFF9F0] px-2.5 py-2">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#641B2B] hover:bg-[#F2E7D5]"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-5 text-center font-display text-sm font-extrabold text-[#32151D]">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#641B2B] hover:bg-[#F2E7D5]"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              {/* Primary Action (Discovery only — no direct ordering) */}
              <Link
                href={`/menu/${dish.category}/${dish.slug}`}
                onClick={onClose}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-[14px] bg-[#641B2B] px-5 py-3.5 font-display text-xs font-extrabold tracking-wider text-[#FFF9F0] uppercase shadow-md transition hover:bg-[#8E3347]"
              >
                View Dish Details • ₹{totalPrice}
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
