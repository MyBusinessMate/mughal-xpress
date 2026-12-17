"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useStorehouse } from "@/context/StorehouseContext";
import { CATEGORIES } from "@/data/menu";
import { getDiscountMetrics, getRatingMetrics, type StorehouseDish } from "@/lib/storehouse/types";
import { ConfirmModal } from "@/components/storehouse/ConfirmModal";

export default function StorehouseMenuPage() {
  const { dishes, toggleDishVisibility, removeDish } = useStorehouse();

  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [visibilityFilter, setVisibilityFilter] = useState<"all" | "published" | "hidden">("all");
  const [menuBookFilter, setMenuBookFilter] = useState<"all" | "included" | "excluded">("all");
  const [sortBy, setSortBy] = useState<"name" | "price" | "rating">("name");
  const [page, setPage] = useState(1);
  const [dishToRemove, setDishToRemove] = useState<StorehouseDish | null>(null);
  const PAGE_SIZE = 15;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return dishes
      .filter((d) => {
        if (q && !d.name.toLowerCase().includes(q)) return false;
        if (categoryFilter !== "all" && d.categoryId !== categoryFilter) return false;
        if (visibilityFilter === "published" && !d.isPublished) return false;
        if (visibilityFilter === "hidden" && d.isPublished) return false;
        if (menuBookFilter === "included" && !d.showInMenuBook) return false;
        if (menuBookFilter === "excluded" && d.showInMenuBook) return false;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "price") return a.sellingPrice - b.sellingPrice;
        if (sortBy === "rating") {
          const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = useMemo(
    () => filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [filtered, safePage]
  );

  return (
            getRatingMetrics(b.ratingDistribution).averageRating -
            getRatingMetrics(a.ratingDistribution).averageRating
          );
        }
        return a.name.localeCompare(b.name);
      });
  }, [dishes, query, categoryFilter, visibilityFilter, menuBookFilter, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = useMemo(
    () => filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [filtered, safePage]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-[#EAEAEA] pb-5 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-semibold text-[#111111]">Menu Management</h1>
          <p className="mt-1 text-xs text-[#787774]">
            Manage dishes, pricing, ratings, delivery links, and visibility.
          </p>
        </div>
        <Link
          href="/storehouse/menu/new"
          className="inline-flex items-center justify-center rounded-md bg-[#641B2B] px-4 py-2 text-xs font-medium text-white hover:bg-[#4e1421]"
        >
          + Add New Dish
        </Link>
      </div>

      {/* Filters */}
      <div className="grid gap-3 rounded-lg border border-[#EAEAEA] bg-white p-4 sm:grid-cols-2 lg:grid-cols-5">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search dish name..."
          className="rounded-md border border-[#EAEAEA] px-3 py-1.5 text-xs focus:border-[#641B2B] focus:outline-none"
        />
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="rounded-md border border-[#EAEAEA] px-3 py-1.5 text-xs focus:border-[#641B2B] focus:outline-none"
        >
          <option value="all">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
        <select
          value={visibilityFilter}
          onChange={(e) => setVisibilityFilter(e.target.value as "all" | "published" | "hidden")}
          className="rounded-md border border-[#EAEAEA] px-3 py-1.5 text-xs focus:border-[#641B2B] focus:outline-none"
        >
          <option value="all">All Visibility</option>
          <option value="published">Published</option>
          <option value="hidden">Hidden</option>
        </select>
        <select
          value={menuBookFilter}
          onChange={(e) => setMenuBookFilter(e.target.value as "all" | "included" | "excluded")}
          className="rounded-md border border-[#EAEAEA] px-3 py-1.5 text-xs focus:border-[#641B2B] focus:outline-none"
        >
          <option value="all">Menu Book: All</option>
          <option value="included">In Menu Book</option>
          <option value="excluded">Not in Menu Book</option>
        </select>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as "name" | "price" | "rating")}
          className="rounded-md border border-[#EAEAEA] px-3 py-1.5 text-xs focus:border-[#641B2B] focus:outline-none"
        >
          <option value="name">Sort by Name</option>
          <option value="price">Sort by Price</option>
          <option value="rating">Sort by Rating</option>
        </select>
      </div>

      {/* Empty state */}
      {filtered.length === 0 ? (
        <div className="rounded-lg border border-[#EAEAEA] bg-white p-10 text-center">
          <p className="text-sm font-medium text-[#111111]">No dishes match your filters.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategoryFilter("all");
              setVisibilityFilter("all");
              setMenuBookFilter("all");
            }}
            className="mt-3 rounded-md border border-[#EAEAEA] px-4 py-1.5 text-xs font-medium text-[#2F3437] hover:bg-[#F7F6F3]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden overflow-x-auto rounded-lg border border-[#EAEAEA] bg-white md:block">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#EAEAEA] bg-[#F7F6F3] text-[#787774]">
                <tr>
                  <th className="px-4 py-3 font-medium">Dish</th>
                  <th className="px-4 py-3 font-medium">Category</th>
                  <th className="px-4 py-3 font-medium">Price</th>
                  <th className="px-4 py-3 font-medium">Discount</th>
                  <th className="px-4 py-3 font-medium">Rating</th>
                  <th className="px-4 py-3 font-medium">Menu Book</th>
                  <th className="px-4 py-3 font-medium">Visibility</th>
                  <th className="px-4 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAEAEA]">
                {paginated.map((dish) => {
                  const primaryImg =
                    dish.media.find((m) => m.isPrimary)?.url ?? dish.media[0]?.url;
                  const { discountPercentage } = getDiscountMetrics(
                    dish.originalPrice,
                    dish.sellingPrice
                  );
                  const { averageRating, totalRatings } = getRatingMetrics(
                    dish.ratingDistribution
                  );

                  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = useMemo(
    () => filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [filtered, safePage]
  );

  return (
                    <tr key={dish.id} className="hover:bg-[#F7F6F3]/60">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          {primaryImg && (
                            <img
                              src={primaryImg}
                              alt={dish.name}
                              className="h-10 w-10 rounded object-cover"
                            />
                          )}
                          <div>
                            <div className="font-medium text-[#111111]">{dish.name}</div>
                            <div className="text-[11px] text-[#787774]">/{dish.slug}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-[#2F3437]">{dish.categoryLabel}</td>
                      <td className="px-4 py-3">
                        <span className="font-medium text-[#111111]">₹{dish.sellingPrice}</span>
                        {dish.originalPrice > dish.sellingPrice && (
                          <span className="ml-1.5 text-[11px] text-[#787774] line-through">
                            ₹{dish.originalPrice}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        {discountPercentage > 0 ? (
                          <span className="rounded-full bg-[#EDF3EC] px-2 py-0.5 text-[11px] font-medium text-[#346538]">
                            {discountPercentage}% OFF
                          </span>
                        ) : (
                          <span className="text-[#787774]">—</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-[#2F3437]">
                        {totalRatings > 0 ? `${averageRating} (${totalRatings})` : "—"}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                            dish.showInMenuBook
                              ? "bg-[#E1F3FE] text-[#1F6C9F]"
                              : "bg-[#F7F6F3] text-[#787774]"
                          }`}
                        >
                          {dish.showInMenuBook ? "Included" : "Excluded"}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                            dish.isPublished
                              ? "bg-[#EDF3EC] text-[#346538]"
                              : "bg-[#FDEBEC] text-[#9F2F2D]"
                          }`}
                        >
                          {dish.isPublished ? "Published" : "Hidden"}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <Link
                            href={`/menu/${dish.categoryId}/${dish.slug}`}
                            target="_blank"
                            className="rounded border border-[#EAEAEA] px-2 py-1 text-[11px] hover:bg-[#F7F6F3]"
                          >
                            View
                          </Link>
                          <Link
                            href={`/storehouse/menu/${dish.id}`}
                            className="rounded border border-[#EAEAEA] px-2 py-1 text-[11px] font-medium hover:bg-[#F7F6F3]"
                          >
                            Edit
                          </Link>
                          <button
                            type="button"
                            onClick={() => toggleDishVisibility(dish.id)}
                            className="rounded border border-[#EAEAEA] px-2 py-1 text-[11px] hover:bg-[#F7F6F3]"
                          >
                            {dish.isPublished ? "Hide" : "Unhide"}
                          </button>
                          <button
                            type="button"
                            onClick={() => setDishToRemove(dish)}
                            className="rounded border border-[#EAEAEA] px-2 py-1 text-[11px] text-[#9F2F2D] hover:bg-[#FDEBEC]"
                          >
                            Remove
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="space-y-3 md:hidden">
            {filtered.map((dish) => (
              <div
                key={dish.id}
                className="rounded-lg border border-[#EAEAEA] bg-white p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm font-semibold text-[#111111]">{dish.name}</div>
                    <div className="text-xs text-[#787774]">
                      {dish.categoryLabel} · ₹{dish.sellingPrice}
                    </div>
                  </div>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                      dish.isPublished
                        ? "bg-[#EDF3EC] text-[#346538]"
                        : "bg-[#FDEBEC] text-[#9F2F2D]"
                    }`}
                  >
                    {dish.isPublished ? "Published" : "Hidden"}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link
                    href={`/storehouse/menu/${dish.id}`}
                    className="rounded border border-[#EAEAEA] px-3 py-1.5 text-xs font-medium"
                  >
                    Edit Dish
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleDishVisibility(dish.id)}
                    className="rounded border border-[#EAEAEA] px-3 py-1.5 text-xs"
                  >
                    {dish.isPublished ? "Hide" : "Unhide"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDishToRemove(dish)}
                    className="rounded border border-[#EAEAEA] px-3 py-1.5 text-xs text-[#9F2F2D]"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-between rounded-lg border border-[#EAEAEA] bg-white px-4 py-3 text-xs">
          <span className="text-[#787774]">
            Page {safePage} of {totalPages} ({filtered.length} dishes)
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="rounded border border-[#EAEAEA] px-3 py-1 disabled:opacity-40"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="rounded border border-[#EAEAEA] px-3 py-1 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      )}

      <ConfirmModal
        open={Boolean(dishToRemove)}
        title="Remove Dish"
        description={`Are you sure you want to remove "${dishToRemove?.name}" from the prototype menu? This will also remove it from Menu Book calculations.`}
        confirmLabel="Remove Dish"
        onConfirm={() => {
          if (dishToRemove) removeDish(dishToRemove.id);
          setDishToRemove(null);
        }}
        onCancel={() => setDishToRemove(null)}
      />
    </div>
  );
}
