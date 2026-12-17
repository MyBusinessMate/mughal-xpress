"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Heart, ExternalLink, ChevronRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { MughalFooter } from "@/components/MughalFooter";
import { ProductCard, VegIndicator } from "@/components/ProductCard";
import { FaqSection } from "@/components/FaqSection";
import { getDishBySlug, getRelatedDishes } from "@/data/menu";
import { SITE_CONFIG } from "@/data/site-config";
import { useSaved } from "@/context/SavedContext";
import { RecentlyExplored, recordDishVisit } from "@/components/experiences/RecentlyExplored";

export default function DishDetailPage({
  params,
}: {
  params: Promise<{ category: string; "dish-slug": string }>;
}) {
  const { category, "dish-slug": dishSlug } = use(params);
  const dish = getDishBySlug(category, dishSlug);
  useEffect(() => {
    if (dish) recordDishVisit(dish.id);
  }, [dish]);
  if (!dish) notFound();

  const [portionIdx, setPortionIdx] = useState(0);
  const { isSaved, toggleSave } = useSaved();
  const saved = isSaved(dish.id);

  const activePrice = dish.portions ? dish.portions[portionIdx].price : dish.price;
  const related = getRelatedDishes(dish, 3);

  const { swiggyUrl, zomatoUrl, otherDeliveryUrl } = SITE_CONFIG.ordering;
  const hasAnyExternal = Boolean(swiggyUrl || zomatoUrl || otherDeliveryUrl);

  return (
    <div className="min-h-screen bg-[#F2E7D5] text-[#32151D]">
      <Navbar />

      <main className="mx-auto max-w-[1320px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs text-[#765D5D]">
          <Link href="/" className="hover:text-[#641B2B]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/menu" className="hover:text-[#641B2B]">
            Menu
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href={`/menu/${dish.category}`} className="hover:text-[#641B2B]">
            {dish.categoryLabel}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-semibold text-[#32151D]">{dish.name}</span>
        </nav>

        {/* Two-Column Product Layout */}
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Hero Image (No cropping) */}
          <div className="overflow-hidden rounded-[28px] border border-[#DCC9B8] bg-[#FFF9F0] p-4 lg:col-span-6">
            <img
              src={dish.image}
              alt={dish.name}
              className="aspect-square w-full rounded-[20px] object-contain"
            />
          </div>

          {/* Right: Product Info & Ordering Controls */}
          <div className="space-y-6 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <VegIndicator isVeg={dish.isVeg} />
                  <span className="text-xs font-bold tracking-wider text-[#765D5D] uppercase">
                    {dish.categoryLabel}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => toggleSave(dish.id)}
                  aria-label={saved ? "Remove from saved" : "Save dish"}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DCC9B8] bg-[#FFF9F0] px-3.5 py-1.5 text-xs font-bold text-[#641B2B]"
                >
                  <Heart className={`h-4 w-4 ${saved ? "fill-[#641B2B]" : ""}`} />
                  {saved ? "Saved" : "Save"}
                </button>
              </div>

              <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#32151D] sm:text-4xl">
                {dish.name}
              </h1>

              {dish.tagline && (
                <p className="mt-2 text-base text-[#765D5D]">{dish.tagline}</p>
              )}

              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-display text-3xl font-extrabold text-[#641B2B]">
                  ₹{activePrice}
                </span>
                <span
                  className={`rounded-full px-3 py-0.5 text-[11px] font-bold uppercase ${
                    dish.available
                      ? "bg-emerald-700/10 text-emerald-800"
                      : "bg-[#32151D]/10 text-[#32151D]"
                  }`}
                >
                  {dish.available ? "Available" : "Currently Unavailable"}
                </span>
              </div>
            </div>

            {/* Portion Selector (Biryanis only) */}
            {dish.portions && (
              <div className="rounded-[16px] border border-[#DCC9B8] bg-[#FFF9F0] p-4">
                <p className="text-xs font-bold tracking-wider text-[#765D5D] uppercase">
                  Choose Portion
                </p>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  {dish.portions.map((portion, idx) => (
                    <button
                      key={portion.label}
                      type="button"
                      onClick={() => setPortionIdx(idx)}
                      className={`flex items-center justify-between rounded-[12px] border px-4 py-3 font-display text-sm font-bold transition ${
                        portionIdx === idx
                          ? "border-[#641B2B] bg-[#641B2B] text-[#FFF9F0]"
                          : "border-[#DCC9B8] bg-[#F2E7D5] text-[#32151D] hover:border-[#641B2B]"
                      }`}
                    >
                      <span>{portion.label}</span>
                      <span>₹{portion.price}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Spice Level & Dietary Indicator */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DCC9B8] bg-[#FFF9F0] px-3 py-1 text-xs font-bold text-[#641B2B]">
                Spice: Medium
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DCC9B8] bg-[#FFF9F0] px-3 py-1 text-xs font-bold text-[#32151D]">
                {dish.isVeg ? "Vegetarian" : "Non-Vegetarian"}
              </span>
            </div>

            {/* Mode A: External Ordering Actions */}
            <div className="space-y-3 rounded-[22px] border border-[#DCC9B8] bg-[#FFF9F0] p-5">
              <p className="font-display text-xs font-extrabold tracking-wider text-[#765D5D] uppercase">
                Order This Dish
              </p>

              {hasAnyExternal ? (
                <div className="flex flex-col gap-3 sm:flex-row">
                  {swiggyUrl && (
                    <a
                      href={swiggyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#641B2B] px-5 py-3 font-display text-xs font-extrabold tracking-wider text-[#FFF9F0] uppercase hover:bg-[#8E3347]"
                    >
                      ORDER ON SWIGGY <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {zomatoUrl && (
                    <a
                      href={zomatoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#641B2B] bg-[#FFF9F0] px-5 py-3 font-display text-xs font-extrabold tracking-wider text-[#641B2B] uppercase hover:bg-[#F2E7D5]"
                    >
                      ORDER ON ZOMATO <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {otherDeliveryUrl && (
                    <a
                      href={otherDeliveryUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#DCC9B8] px-5 py-3 font-display text-xs font-extrabold tracking-wider text-[#32151D] uppercase"
                    >
                      OTHER DELIVERY OPTIONS <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              ) : (
                <div className="rounded-[12px] bg-[#F2E7D5] p-4 text-sm text-[#32151D]">
                  <p className="font-semibold">
                    Online ordering partner links (Swiggy / Zomato) are not yet configured.
                  </p>
                  <p className="mt-1 text-xs text-[#765D5D]">
                    Visit Mughal Xpress in-store or check our{" "}
                    <Link href="/contact" className="font-bold text-[#641B2B] underline">
                      Contact page
                    </Link>{" "}
                    for direct ordering details.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Related Dishes */}
        <section className="mt-16 border-t border-[#DCC9B8] pt-12">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#32151D] sm:text-3xl">
            YOU MIGHT ALSO CRAVE
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.id} dish={item} />
            ))}
          </div>
        </section>
        <RecentlyExplored excludeId={dish.id} />
      </main>

      <FaqSection
        faqs={[
          {
            question: `What is ${dish.name}?`,
            answer:
              dish.tagline ||
              `${dish.name} is a signature ${dish.categoryLabel} dish prepared fresh at Mughal Xpress.`,
          },
          {
            question: `How can I order ${dish.name}?`,
            answer:
              "Use the Order Now options on this page to open our configured delivery partner platforms (Swiggy or Zomato).",
          },
        ]}
      />

      <MughalFooter />
      <MobileBottomNav />
    </div>
  );
}
