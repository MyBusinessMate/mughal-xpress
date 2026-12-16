"use client";

import { useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { MughalFooter } from "@/components/MughalFooter";
import { ProductCard } from "@/components/ProductCard";
import { ProductBottomSheet } from "@/components/ProductBottomSheet";
import { CATEGORIES, MENU_ITEMS, DishItem } from "@/data/menu";

export default function MenuPage() {
  const [query, setQuery] = useState("");
  const [dietFilter, setDietFilter] = useState<"all" | "veg" | "nonveg">("all");
  const [quickViewDish, setQuickViewDish] = useState<DishItem | null>(null);

  const filtered = MENU_ITEMS.filter((dish) => {
    if (dietFilter === "veg" && !dish.isVeg) return false;
    if (dietFilter === "nonveg" && dish.isVeg) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      return (
        dish.name.toLowerCase().includes(q) ||
        dish.categoryLabel.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-[#F2E7D5] text-[#32151D]">
      <Navbar />

      <main className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-display text-xs font-extrabold tracking-[0.2em] text-[#641B2B] uppercase">
            Mughal Xpress Menu
          </span>
          <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Whatever You&apos;re Craving.
          </h1>
          <p className="mt-2 text-sm text-[#765D5D] sm:text-base">
            Explore our complete menu across biryanis, starters, seafood, curries, and breads.
          </p>
        </div>

        {/* Sticky Category & Filter Bar */}
        <div className="sticky top-16 z-30 -mx-4 mt-6 border-y border-[#DCC9B8] bg-[#F2E7D5]/95 px-4 py-3 backdrop-blur-md sm:-mx-6 sm:px-6 lg:top-20 lg:-mx-8 lg:px-8">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
              <Link
                href="/menu"
                className="shrink-0 rounded-full bg-[#641B2B] px-4 py-1.5 font-display text-xs font-bold text-[#FFF9F0] uppercase"
              >
                All ({MENU_ITEMS.length})
              </Link>
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/menu/${cat.slug}`}
                  className="shrink-0 rounded-full border border-[#DCC9B8] bg-[#FFF9F0] px-4 py-1.5 font-display text-xs font-bold text-[#32151D] uppercase transition hover:border-[#641B2B]"
                >
                  {cat.shortName}
                </Link>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative flex-1 sm:w-56 sm:flex-none">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#765D5D]" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter dishes..."
                  className="w-full rounded-full border border-[#DCC9B8] bg-[#FFF9F0] py-1.5 pr-3 pl-8 text-xs text-[#32151D] focus:border-[#641B2B] focus:outline-none"
                />
              </div>
              {(["all", "veg", "nonveg"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setDietFilter(mode)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-bold uppercase transition ${
                    dietFilter === mode
                      ? "border-[#641B2B] bg-[#641B2B] text-[#FFF9F0]"
                      : "border-[#DCC9B8] bg-[#FFF9F0] text-[#32151D]"
                  }`}
                >
                  {mode === "all" ? "All" : mode === "veg" ? "Veg" : "Non-Veg"}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results */}
        {filtered.length > 0 ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((dish) => (
              <ProductCard key={dish.id} dish={dish} onQuickView={setQuickViewDish} />
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-[22px] border border-[#DCC9B8] bg-[#FFF9F0] p-10 text-center">
            <p className="font-display text-lg font-bold">No dishes match your current filter.</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setDietFilter("all");
              }}
              className="mt-4 rounded-full bg-[#641B2B] px-5 py-2 font-display text-xs font-bold text-[#FFF9F0] uppercase"
            >
              Reset Filters
            </button>
          </div>
        )}
      </main>

      <MughalFooter />
      <MobileBottomNav />
      <ProductBottomSheet dish={quickViewDish} onClose={() => setQuickViewDish(null)} />
    </div>
  );
}
