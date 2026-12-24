"use client";

import { useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { MughalFooter } from "@/components/MughalFooter";
import { ProductCard } from "@/components/ProductCard";
import { ProductBottomSheet } from "@/components/ProductBottomSheet";
import { FaqSection } from "@/components/FaqSection";
import { CATEGORIES, type DishItem } from "@/data/menu";
import { useStorehouse } from "@/context/StorehouseContext";

export default function MenuPage() {
  const { dishes } = useStorehouse();
  const [query, setQuery] = useState("");
  const [dietFilter, setDietFilter] = useState<"all" | "veg" | "nonveg">("all");
  const [priceFilter, setPriceFilter] = useState<"all" | "under250" | "250to450" | "above450">("all");
  const [quickViewDish, setQuickViewDish] = useState<DishItem | null>(null);

  const MENU_ITEMS: DishItem[] = dishes
    .filter((d) => d.isPublished)
    .map((d) => ({
      id: d.id,
      slug: d.slug,
      name: d.name,
      category: d.categoryId,
      categoryLabel: d.categoryLabel,
      price: d.sellingPrice,
      isVeg: d.isVeg,
      image: d.media.find((m) => m.isPrimary)?.url ?? d.media[0]?.url ?? "",
      tagline: d.shortDescription,
      featured: d.isFeatured,
      available: d.availabilityStatus === "Available",
    }));

  const filtered = MENU_ITEMS.filter((dish) => {
    if (dietFilter === "veg" && !dish.isVeg) return false;
    if (dietFilter === "nonveg" && dish.isVeg) return false;
    if (priceFilter === "under250" && dish.price >= 250) return false;
    if (priceFilter === "250to450" && (dish.price < 250 || dish.price > 450)) return false;
    if (priceFilter === "above450" && dish.price <= 450) return false;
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
    <div className="min-h-screen bg-[#EDE0CB] text-[#000000]">
      <Navbar />

      <main className="mx-auto max-w-[1320px] px-4 py-6 sm:px-6 lg:px-8">
        {/* Harvest-style Layered Menu Header Card */}
        <div className="overflow-hidden rounded-[24px] bg-[#000000] p-4 sm:p-6">
          <div className="rounded-[18px] bg-[#F6EFE3] p-5 text-[#000000] shadow-lg sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h1 className="font-display text-2xl font-extrabold tracking-tight sm:text-4xl">
                  Mughal Xpress Menu
                </h1>
                <p className="mt-1 text-xs text-[#765D5D] sm:text-sm">
                  {MENU_ITEMS.length} dishes across {CATEGORIES.length} categories
                </p>
              </div>
              <Link
                href="/offers"
                className="inline-flex items-center gap-2 rounded-[12px] border border-[#D4AF37] bg-[#EDE0CB]/60 px-3.5 py-2 text-xs font-bold text-[#F30805]"
              >
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#F30805] text-[10px] font-black text-[#F6EFE3]">
                  %
                </span>
                <span>Use XPRESSGRID</span>
              </Link>
            </div>
          </div>
        </div>

        {/* 4 Visual Quick-Pick Spotlight Cards */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {CATEGORIES.slice(0, 4).map((cat) => (
            <Link
              key={cat.slug}
              href={`/menu/${cat.slug}`}
              className="group relative overflow-hidden rounded-[18px] border border-[#D4AF37] bg-[#F6EFE3] p-3 transition hover:-translate-y-0.5 hover:border-[#F30805]"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-[12px] bg-[#EDE0CB]">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <p className="mt-2.5 font-display text-xs font-extrabold text-[#000000] sm:text-sm">
                {cat.name}
              </p>
              <span className="text-[11px] font-bold text-[#F30805]">Explore →</span>
            </Link>
          ))}
        </div>

        {/* Sticky Category & Filter Bar */}
        <div className="sticky top-16 z-30 -mx-4 mt-6 border-y border-[#D4AF37] bg-[#EDE0CB]/95 px-4 py-3 backdrop-blur-md sm:-mx-6 sm:px-6 lg:top-20 lg:-mx-8 lg:px-8">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
              <Link
                href="/menu"
                className="shrink-0 rounded-full bg-[#F30805] px-4 py-1.5 font-display text-xs font-bold text-[#F6EFE3] uppercase"
              >
                All ({MENU_ITEMS.length})
              </Link>
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/menu/${cat.slug}`}
                  className="shrink-0 rounded-full border border-[#D4AF37] bg-[#F6EFE3] px-4 py-1.5 font-display text-xs font-bold text-[#000000] uppercase transition hover:border-[#F30805]"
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
                  className="w-full rounded-full border border-[#D4AF37] bg-[#F6EFE3] py-1.5 pr-3 pl-8 text-xs text-[#000000] focus:border-[#F30805] focus:outline-none"
                />
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {(["all", "veg", "nonveg"] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setDietFilter(mode)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-bold uppercase transition ${
                      dietFilter === mode
                        ? "border-[#F30805] bg-[#F30805] text-[#F6EFE3]"
                        : "border-[#D4AF37] bg-[#F6EFE3] text-[#000000]"
                    }`}
                  >
                    {mode === "all" ? "All" : mode === "veg" ? "Veg" : "Non-Veg"}
                  </button>
                ))}
                {(
                  [
                    { id: "all", label: "Any Price" },
                    { id: "under250", label: "Under ₹250" },
                    { id: "250to450", label: "₹250–₹450" },
                    { id: "above450", label: "₹450+" },
                  ] as const
                ).map((pf) => (
                  <button
                    key={pf.id}
                    type="button"
                    onClick={() => setPriceFilter(pf.id)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-bold uppercase transition ${
                      priceFilter === pf.id
                        ? "border-[#000000] bg-[#000000] text-[#F6EFE3]"
                        : "border-[#D4AF37] bg-[#F6EFE3] text-[#000000]"
                    }`}
                  >
                    {pf.label}
                  </button>
                ))}
              </div>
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
          <div className="mt-12 rounded-[22px] border border-[#D4AF37] bg-[#F6EFE3] p-10 text-center">
            <p className="font-display text-lg font-bold">No dishes match your current filter.</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setDietFilter("all");
              }}
              className="mt-4 rounded-full bg-[#F30805] px-5 py-2 font-display text-xs font-bold text-[#F6EFE3] uppercase"
            >
              Reset Filters
            </button>
          </div>
        )}
      </main>

      <FaqSection
        faqs={[
          {
            question: "Where can I explore the complete Mughal Xpress menu?",
            answer:
              "You can browse the complete Mughal Xpress menu right here on the Menu page, or jump directly into any category such as Biryani, Chicken Starters, Mutton Specials, Seafood, Vegetarian, Curries, Chinese, Combos, and Breads.",
          },
          {
            question: "What food categories are available at Mughal Xpress?",
            answer:
              "Mughal Xpress offers Biryani, Chicken Starters, Mutton Specials, Seafood Favourites, Vegetarian Favourites, Curries, Chinese Course, Combos & Meals, and Breads & Extras.",
          },
          {
            question: "How can I order from Mughal Xpress?",
            answer:
              "Use the Order Now options on Mughal Xpress to open our configured delivery partner platforms (Swiggy or Zomato) and place your order.",
          },
        ]}
      />

      <MughalFooter />
      <MobileBottomNav />
      <ProductBottomSheet dish={quickViewDish} onClose={() => setQuickViewDish(null)} />
    </div>
  );
}
