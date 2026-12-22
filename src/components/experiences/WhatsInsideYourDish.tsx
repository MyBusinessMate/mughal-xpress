"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MENU_ITEMS, CategorySlug } from "@/data/menu";
import { VegIndicator } from "@/components/ProductCard";

const FILTER_TABS: { slug: CategorySlug; label: string }[] = [
  { slug: "biryani", label: "Biryani" },
  { slug: "starters", label: "Starters" },
  { slug: "seafood", label: "Seafood" },
  { slug: "vegetarian", label: "Vegetarian" },
  { slug: "chinese", label: "Chinese" },
];

export function WhatsInsideYourDish() {
  const [activeCat, setActiveCat] = useState<CategorySlug>("biryani");
  const catDishes = MENU_ITEMS.filter((d) => d.category === activeCat);
  const [selectedId, setSelectedId] = useState<string>(catDishes[0]?.id || "");

  const currentDish =
    catDishes.find((d) => d.id === selectedId) ?? catDishes[0] ?? MENU_ITEMS[0];

  const handleCatChange = (slug: CategorySlug) => {
    setActiveCat(slug);
    const first = MENU_ITEMS.find((d) => d.category === slug);
    if (first) setSelectedId(first.id);
  };

  return (
    <section className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-2xl">
        <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#000000] sm:text-4xl">
          WHAT&apos;S INSIDE YOUR DISH?
        </h2>
        <p className="mt-2 text-sm text-[#765D5D] sm:text-base">
          Every dish has a story. Here&apos;s what goes into yours.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="no-scrollbar mb-6 flex gap-2 overflow-x-auto pb-2">
        {FILTER_TABS.map((tab) => (
          <button
            key={tab.slug}
            type="button"
            onClick={() => handleCatChange(tab.slug)}
            className={`shrink-0 rounded-full border px-4 py-2 font-display text-xs font-bold uppercase transition ${
              activeCat === tab.slug
                ? "border-[#F30805] bg-[#F30805] text-[#F6EFE3]"
                : "border-[#D4AF37] bg-[#F6EFE3] text-[#000000] hover:border-[#F30805]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Dish Selector Pills */}
      <div className="no-scrollbar mb-8 flex gap-2 overflow-x-auto pb-2">
        {catDishes.map((dish) => (
          <button
            key={dish.id}
            type="button"
            onClick={() => setSelectedId(dish.id)}
            className={`shrink-0 rounded-[12px] border px-3.5 py-2 text-xs font-bold transition ${
              currentDish.id === dish.id
                ? "border-[#000000] bg-[#000000] text-[#F6EFE3]"
                : "border-[#D4AF37] bg-[#F6EFE3] text-[#000000] hover:border-[#F30805]"
            }`}
          >
            {dish.name}
          </button>
        ))}
      </div>

      {/* Split Dish Breakdown */}
      <div className="grid items-center gap-8 rounded-[24px] border border-[#D4AF37] bg-[#F6EFE3] p-6 sm:p-8 lg:grid-cols-12">
        <div className="overflow-hidden rounded-[18px] bg-[#EDE0CB]/60 p-3 lg:col-span-5">
          <img
            src={currentDish.image}
            alt={currentDish.name}
            className="aspect-square w-full rounded-[14px] object-contain"
          />
        </div>

        <div className="space-y-4 lg:col-span-7">
          <div className="flex items-center gap-2">
            <VegIndicator isVeg={currentDish.isVeg} />
            <span className="font-display text-xs font-extrabold tracking-widest text-[#F30805] uppercase">
              {currentDish.categoryLabel}
            </span>
          </div>

          <h3 className="font-display text-2xl font-extrabold text-[#000000] sm:text-3xl">
            {currentDish.name}
          </h3>

          {currentDish.tagline && (
            <p className="text-sm text-[#765D5D]">{currentDish.tagline}</p>
          )}

          <div className="grid gap-3 pt-2 sm:grid-cols-2">
            <div className="rounded-[14px] border border-[#D4AF37] bg-[#EDE0CB]/50 p-3.5">
              <span className="font-display text-[10px] font-extrabold tracking-widest text-[#F30805] uppercase">
                DIETARY
              </span>
              <p className="mt-1 text-sm font-bold text-[#000000]">
                {currentDish.isVeg ? "Vegetarian" : "Non-Vegetarian"}
              </p>
            </div>
            <div className="rounded-[14px] border border-[#D4AF37] bg-[#EDE0CB]/50 p-3.5">
              <span className="font-display text-[10px] font-extrabold tracking-widest text-[#F30805] uppercase">
                MENU PRICE
              </span>
              <p className="mt-1 text-sm font-bold text-[#000000]">
                {currentDish.portions
                  ? `Half ₹${currentDish.portions[0].price} / Full ₹${currentDish.portions[1].price}`
                  : `₹${currentDish.price}`}
              </p>
            </div>
          </div>

          <div className="pt-2">
            <Link
              href={`/menu/${currentDish.category}/${currentDish.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#F30805] px-6 py-3 font-display text-xs font-extrabold tracking-wider text-[#F6EFE3] uppercase transition hover:bg-[#C90603]"
            >
              DISCOVER THIS DISH <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
