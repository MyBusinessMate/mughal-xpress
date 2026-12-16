"use client";

import { useState, use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { MughalFooter } from "@/components/MughalFooter";
import { ProductCard } from "@/components/ProductCard";
import { ProductBottomSheet } from "@/components/ProductBottomSheet";
import { CATEGORIES, CategorySlug, DishItem, getDishesByCategory } from "@/data/menu";

export default function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = use(params);
  const catInfo = CATEGORIES.find((c) => c.slug === category);
  if (!catInfo) notFound();

  const [dietFilter, setDietFilter] = useState<"all" | "veg" | "nonveg">("all");
  const [quickViewDish, setQuickViewDish] = useState<DishItem | null>(null);

  const dishes = getDishesByCategory(category as CategorySlug).filter((d) => {
    if (dietFilter === "veg") return d.isVeg;
    if (dietFilter === "nonveg") return !d.isVeg;
    return true;
  });

  const relatedCategories = CATEGORIES.filter((c) => c.slug !== category).slice(0, 3);

  return (
    <div className="min-h-screen bg-[#F2E7D5] text-[#32151D]">
      <Navbar />

      <main className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 lg:px-8">
        {/* Category Hero */}
        <div className="grid items-center gap-6 overflow-hidden rounded-[28px] bg-[#3D101C] p-6 text-[#FFF9F0] sm:p-10 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-7">
            <Link
              href="/menu"
              className="inline-block font-display text-xs font-bold tracking-widest text-[#DCC9B8] uppercase hover:underline"
            >
              ← All Categories
            </Link>
            <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              {catInfo.name}
            </h1>
            <p className="max-w-xl text-sm text-[#F2E7D5]/90 sm:text-base">
              {catInfo.description}
            </p>
          </div>
          <div className="aspect-[5/4] overflow-hidden rounded-[20px] lg:col-span-5">
            <img
              src={catInfo.image}
              alt={catInfo.name}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Sticky Category Nav & Diet Filter */}
        <div className="sticky top-16 z-30 -mx-4 mt-6 border-y border-[#DCC9B8] bg-[#F2E7D5]/95 px-4 py-3 backdrop-blur-md sm:-mx-6 sm:px-6 lg:top-20 lg:-mx-8 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
              {CATEGORIES.map((c) => (
                <Link
                  key={c.slug}
                  href={`/menu/${c.slug}`}
                  className={`shrink-0 rounded-full px-4 py-1.5 font-display text-xs font-bold uppercase transition ${
                    c.slug === category
                      ? "bg-[#641B2B] text-[#FFF9F0]"
                      : "border border-[#DCC9B8] bg-[#FFF9F0] text-[#32151D] hover:border-[#641B2B]"
                  }`}
                >
                  {c.shortName}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-2">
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

        {/* Dish Feed */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {dishes.map((dish) => (
            <ProductCard key={dish.id} dish={dish} onQuickView={setQuickViewDish} />
          ))}
        </div>

        {/* Related Categories */}
        <section className="mt-16 border-t border-[#DCC9B8] pt-10">
          <h2 className="font-display text-2xl font-extrabold text-[#32151D]">
            Keep Exploring
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {relatedCategories.map((c) => (
              <Link
                key={c.slug}
                href={`/menu/${c.slug}`}
                className="flex items-center gap-4 rounded-[16px] border border-[#DCC9B8] bg-[#FFF9F0] p-3 transition hover:border-[#641B2B]"
              >
                <img
                  src={c.image}
                  alt={c.name}
                  className="h-16 w-16 rounded-[12px] object-cover"
                />
                <div>
                  <h3 className="font-display text-base font-bold text-[#32151D]">{c.name}</h3>
                  <span className="text-xs font-semibold text-[#641B2B]">View Category →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <MughalFooter />
      <MobileBottomNav />
      <ProductBottomSheet dish={quickViewDish} onClose={() => setQuickViewDish(null)} />
    </div>
  );
}
