"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useStorehouse } from "@/context/StorehouseContext";

export default function StorehouseMenuBookPage() {
  const { dishes, toggleMenuBookVisibility, moveMenuBookDish } = useStorehouse();
  const [selectedPage, setSelectedPage] = useState(1);

  const eligibleDishes = useMemo(() => {
    return [...dishes]
      .filter((d) => d.isPublished && d.showInMenuBook)
      .sort((a, b) => {
        if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
        return a.menuBookOrder - b.menuBookOrder;
      });
  }, [dishes]);

  const totalPages = Math.max(1, Math.ceil(eligibleDishes.length / 5));
  const safePage = Math.min(selectedPage, totalPages);
  const pageDishes = eligibleDishes.slice((safePage - 1) * 5, safePage * 5);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-[#EAEAEA] pb-5 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-semibold text-[#111111]">Menu Book</h1>
          <p className="mt-1 text-xs text-[#787774]">
            Automatically allocates 5 eligible dishes per page. Prices sync directly from Menu Management.
          </p>
        </div>
        <Link
          href="/mughal-xpress#menu-book"
          target="_blank"
          className="rounded-md border border-[#EAEAEA] bg-white px-3.5 py-2 text-xs font-medium text-[#2F3437] hover:bg-[#F7F6F3]"
        >
          Preview Public Menu Book ↗
        </Link>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        <div className="rounded-lg border border-[#EAEAEA] bg-white p-4">
          <div className="text-xs text-[#787774]">Total Eligible Dishes</div>
          <div className="mt-1 text-2xl font-semibold text-[#111111]">
            {eligibleDishes.length}
          </div>
        </div>
        <div className="rounded-lg border border-[#EAEAEA] bg-white p-4">
          <div className="text-xs text-[#787774]">Total Pages</div>
          <div className="mt-1 text-2xl font-semibold text-[#111111]">{totalPages}</div>
        </div>
        <div className="rounded-lg border border-[#EAEAEA] bg-white p-4">
          <div className="text-xs text-[#787774]">Dishes Per Page</div>
          <div className="mt-1 text-2xl font-semibold text-[#111111]">5</div>
        </div>
      </div>

      {/* Page Selector */}
      <div className="flex flex-wrap items-center gap-2">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setSelectedPage(p)}
            className={`rounded-md px-3 py-1.5 text-xs font-medium ${
              safePage === p
                ? "bg-[#F30805] text-white"
                : "border border-[#EAEAEA] bg-white text-[#2F3437] hover:bg-[#F7F6F3]"
            }`}
          >
            Page {p}
          </button>
        ))}
      </div>

      {/* Page Dishes */}
      <div className="rounded-lg border border-[#EAEAEA] bg-white divide-y divide-[#EAEAEA]">
        {pageDishes.length === 0 ? (
          <div className="p-8 text-center text-xs text-[#787774]">
            No eligible dishes on this page. Enable &quot;Show in Menu Book&quot; in Menu Management.
          </div>
        ) : (
          pageDishes.map((dish, idx) => (
            <div
              key={dish.id}
              className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-3">
                <span className="w-6 text-xs font-mono text-[#787774]">
                  #{(safePage - 1) * 5 + idx + 1}
                </span>
                <div>
                  <div className="text-sm font-medium text-[#111111]">{dish.name}</div>
                  <div className="text-xs text-[#787774]">
                    {dish.categoryLabel} · ₹{dish.sellingPrice}
                    {dish.isFeatured && " · Featured"}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => moveMenuBookDish(dish.id, "up")}
                  className="rounded border border-[#EAEAEA] px-2.5 py-1 text-xs hover:bg-[#F7F6F3]"
                >
                  ↑
                </button>
                <button
                  type="button"
                  onClick={() => moveMenuBookDish(dish.id, "down")}
                  className="rounded border border-[#EAEAEA] px-2.5 py-1 text-xs hover:bg-[#F7F6F3]"
                >
                  ↓
                </button>
                <Link
                  href={`/storehouse/menu/${dish.id}`}
                  className="rounded border border-[#EAEAEA] px-2.5 py-1 text-xs hover:bg-[#F7F6F3]"
                >
                  Edit Price
                </Link>
                <button
                  type="button"
                  onClick={() => toggleMenuBookVisibility(dish.id)}
                  className="rounded border border-[#EAEAEA] px-2.5 py-1 text-xs text-[#9F2F2D] hover:bg-[#FDEBEC]"
                >
                  Exclude
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
