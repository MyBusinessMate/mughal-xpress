"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { MENU_ITEMS, DishItem } from "@/data/menu";

const HISTORY_KEY = "mx_recently_explored";

export function recordDishVisit(dishId: string) {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    const prev: string[] = raw ? JSON.parse(raw) : [];
    const next = [dishId, ...prev.filter((id) => id !== dishId)].slice(0, 8);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
}

export function RecentlyExplored({ excludeId }: { excludeId?: string }) {
  const [dishes, setDishes] = useState<DishItem[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      if (!raw) return;
      const ids: string[] = JSON.parse(raw);
      const resolved = ids
        .filter((id) => id !== excludeId)
        .map((id) => MENU_ITEMS.find((d) => d.id === id && d.available))
        .filter((d): d is DishItem => Boolean(d));
      setDishes(resolved);
    } catch {
      // Ignore storage errors
    }
  }, [excludeId]);

  if (dishes.length === 0) return null;

  const clearHistory = () => {
    try {
      localStorage.removeItem(HISTORY_KEY);
    } catch {
      // Ignore
    }
    setDishes([]);
  };

  return (
    <section className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#000000] sm:text-3xl">
            STILL THINKING ABOUT THESE?
          </h2>
          <p className="mt-1 text-xs text-[#765D5D] sm:text-sm">Your recent cravings.</p>
        </div>
        <button
          type="button"
          onClick={clearHistory}
          className="inline-flex items-center gap-1 text-xs font-bold text-[#765D5D] hover:text-[#F30805]"
        >
          <Trash2 className="h-3.5 w-3.5" /> Clear
        </button>
      </div>

      <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2">
        {dishes.map((dish) => (
          <Link
            key={dish.id}
            href={`/menu/${dish.category}/${dish.slug}`}
            className="w-44 shrink-0 snap-start rounded-[16px] border border-[#D4AF37] bg-[#F6EFE3] p-3 transition hover:border-[#F30805] sm:w-52"
          >
            <img
              src={dish.image}
              alt={dish.name}
              loading="lazy"
              className="aspect-[4/3] w-full rounded-[10px] object-contain"
            />
            <span className="mt-2 block text-[10px] font-bold tracking-wider text-[#F30805] uppercase">
              {dish.categoryLabel}
            </span>
            <h3 className="mt-0.5 line-clamp-1 font-display text-sm font-extrabold text-[#000000]">
              {dish.name}
            </h3>
          </Link>
        ))}
      </div>
    </section>
  );
}
