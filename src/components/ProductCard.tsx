"use client";

import Link from "next/link";
import { Heart, ArrowUpRight } from "lucide-react";
import { DishItem } from "@/data/menu";
import { useSaved } from "@/context/SavedContext";

export function VegIndicator({ isVeg }: { isVeg: boolean }) {
  return (
    <span
      title={isVeg ? "Vegetarian" : "Non-Vegetarian"}
      aria-label={isVeg ? "Vegetarian" : "Non-Vegetarian"}
      className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border ${
        isVeg ? "border-emerald-700" : "border-[#8E3347]"
      }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${isVeg ? "bg-emerald-700" : "bg-[#8E3347]"}`}
      />
    </span>
  );
}

export function ProductCard({
  dish,
  onQuickView,
  compact = false,
}: {
  dish: DishItem;
  onQuickView?: (dish: DishItem) => void;
  compact?: boolean;
}) {
  const { isSaved, toggleSave } = useSaved();
  const saved = isSaved(dish.id);
  const href = `/menu/${dish.category}/${dish.slug}`;

  const priceDisplay = dish.portions
    ? `₹${dish.portions[0].price} / ₹${dish.portions[1].price}`
    : `₹${dish.price}`;

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-[16px] border border-[#DCC9B8] bg-[#FFF9F0] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
        !dish.available ? "opacity-75" : ""
      }`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FFF9F0] p-3">
        {/* Signature Burgundy Top-Left Corner Accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-6 -left-6 z-10 h-20 w-20 rounded-full bg-[#641B2B]"
        />

        <Link href={href} className="relative z-0 block h-full w-full">
          <img
            src={dish.image}
            alt={dish.name}
            loading="lazy"
            className={`h-full w-full object-contain transition-transform duration-300 group-hover:scale-105 ${
              !dish.available ? "grayscale" : ""
            }`}
          />
        </Link>

        <button
          type="button"
          onClick={() => toggleSave(dish.id)}
          aria-label={saved ? `Remove ${dish.name} from saved` : `Save ${dish.name}`}
          className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF9F0]/90 text-[#641B2B] shadow-sm backdrop-blur-sm transition hover:scale-105"
        >
          <Heart className={`h-4 w-4 ${saved ? "fill-[#641B2B]" : ""}`} />
        </button>

        {!dish.available && (
          <span className="absolute bottom-3 left-3 rounded-full bg-[#32151D] px-3 py-1 text-[11px] font-bold text-[#FFF9F0] uppercase">
            Currently Unavailable
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <VegIndicator isVeg={dish.isVeg} />
              <span className="text-[11px] font-semibold tracking-wider text-[#765D5D] uppercase">
                {dish.categoryLabel}
              </span>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-display text-sm font-extrabold text-[#641B2B]">
                {priceDisplay}
              </span>
              {dish.originalPrice && dish.originalPrice > dish.price && (
                <span className="text-xs text-[#765D5D] line-through">
                  ₹{dish.originalPrice}
                </span>
              )}
            </div>
          </div>

          <Link href={href} className="mt-2 block">
            <h3 className="line-clamp-1 font-display text-base font-bold text-[#32151D] transition-colors group-hover:text-[#641B2B] sm:text-lg">
              {dish.name}
            </h3>
          </Link>

          {!compact && (
            <p className="mt-1 line-clamp-2 min-h-[32px] text-xs text-[#765D5D]">
              {dish.tagline || ""}
            </p>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between gap-2 pt-2">
          {onQuickView ? (
            <button
              type="button"
              disabled={!dish.available}
              onClick={() => onQuickView(dish)}
              className="inline-flex flex-1 items-center justify-center rounded-full bg-[#641B2B] px-4 py-2 font-display text-xs font-bold tracking-wider text-[#FFF9F0] uppercase transition hover:bg-[#8E3347] disabled:cursor-not-allowed disabled:bg-[#DCC9B8] disabled:text-[#765D5D]"
            >
              {dish.available ? "View Options" : "Unavailable"}
            </button>
          ) : (
            <Link
              href={href}
              className="inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-[#641B2B] px-4 py-2 font-display text-xs font-bold tracking-wider text-[#FFF9F0] uppercase transition hover:bg-[#8E3347]"
            >
              View Dish
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
