"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { MughalFooter } from "@/components/MughalFooter";
import { ProductCard } from "@/components/ProductCard";
import { MENU_ITEMS } from "@/data/menu";
import { useSaved } from "@/context/SavedContext";

export default function SavedPage() {
  const { savedIds } = useSaved();
  const savedDishes = MENU_ITEMS.filter((d) => savedIds.includes(d.id));

  return (
    <div className="min-h-screen bg-[#EDE0CB] text-[#000000]">
      <Navbar />

      <main className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          Saved Dishes
        </h1>
        <p className="mt-2 text-sm text-[#765D5D]">
          Your favourited Mughal Xpress dishes.
        </p>

        {savedDishes.length > 0 ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {savedDishes.map((dish) => (
              <ProductCard key={dish.id} dish={dish} />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-[22px] border border-dashed border-[#D4AF37] bg-[#F6EFE3] p-10 text-center">
            <Heart className="mx-auto h-8 w-8 text-[#F30805]" />
            <p className="mt-3 font-display text-lg font-bold">No saved dishes yet.</p>
            <p className="mt-1 text-sm text-[#765D5D]">
              Tap the heart icon on any dish to save it here.
            </p>
            <Link
              href="/menu"
              className="mt-5 inline-flex rounded-full bg-[#F30805] px-6 py-2.5 font-display text-xs font-bold text-[#F6EFE3] uppercase"
            >
              Explore The Menu
            </Link>
          </div>
        )}
      </main>

      <MughalFooter />
      <MobileBottomNav />
    </div>
  );
}
