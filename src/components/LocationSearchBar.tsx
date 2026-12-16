"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { MapPin, Search, X } from "lucide-react";
import { MENU_ITEMS } from "@/data/menu";
import { SITE_CONFIG } from "@/data/site-config";
import { VegIndicator } from "./ProductCard";

const PROMPTS = [
  "Search Chicken 65 Biryani",
  "Looking for Mutton Biryani?",
  "Craving something spicy?",
];

export function LocationSearchBar({ inputRef }: { inputRef?: React.RefObject<HTMLInputElement | null> }) {
  const [query, setQuery] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const [promptIdx, setPromptIdx] = useState(0);
  const [focused, setFocused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setInterval(() => setPromptIdx((i) => (i + 1) % PROMPTS.length), 3000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setFocused(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const trimmed = query.trim().toLowerCase();
  const results = trimmed
    ? MENU_ITEMS.filter((dish) => {
        if (vegOnly && !dish.isVeg) return false;
        return (
          dish.name.toLowerCase().includes(trimmed) ||
          dish.categoryLabel.toLowerCase().includes(trimmed)
        );
      }).slice(0, 6)
    : [];

  return (
    <section className="border-b border-[#DCC9B8] bg-[#FFF9F0]/70 py-3">
      <div
        ref={containerRef}
        className="relative mx-auto flex max-w-[1320px] flex-col gap-3 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8"
      >
        {/* Location */}
        <div className="flex shrink-0 items-center gap-2 rounded-full border border-[#DCC9B8] bg-[#FFF9F0] px-4 py-2 text-xs font-semibold text-[#32151D]">
          <MapPin className="h-4 w-4 text-[#641B2B]" />
          <span>{SITE_CONFIG.location.address || "Mughal Xpress Kitchen"}</span>
        </div>

        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#765D5D]" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onFocus={() => setFocused(true)}
            onChange={(e) => {
              setQuery(e.target.value);
              setFocused(true);
            }}
            placeholder={PROMPTS[promptIdx]}
            aria-label="Search dishes"
            className="w-full rounded-full border border-[#DCC9B8] bg-[#FFF9F0] py-2.5 pr-10 pl-10 text-sm text-[#32151D] placeholder:text-[#765D5D] focus:border-[#641B2B] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-[#765D5D] hover:text-[#32151D]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Veg Only On/Off Switch */}
        <button
          type="button"
          role="switch"
          aria-checked={vegOnly}
          onClick={() => setVegOnly((v) => !v)}
          className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-[#DCC9B8] bg-[#FFF9F0] px-3.5 py-2 text-xs font-bold text-[#32151D] transition hover:border-[#641B2B]"
        >
          <span>Veg Only</span>
          <span
            className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors duration-200 ${
              vegOnly ? "bg-emerald-700" : "bg-[#DCC9B8]"
            }`}
          >
            <span
              className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform duration-200 ${
                vegOnly ? "translate-x-4.5" : "translate-x-1"
              }`}
            />
          </span>
        </button>

        {/* Live Search Dropdown */}
        {focused && trimmed.length > 0 && (
          <div className="absolute top-full right-4 left-4 z-30 mt-2 overflow-hidden rounded-[22px] border border-[#DCC9B8] bg-[#FFF9F0] shadow-xl sm:right-6 sm:left-6 lg:right-8 lg:left-8">
            {results.length > 0 ? (
              <ul className="divide-y divide-[#DCC9B8]/60">
                {results.map((dish) => (
                  <li key={dish.id}>
                    <Link
                      href={`/menu/${dish.category}/${dish.slug}`}
                      onClick={() => setFocused(false)}
                      className="flex items-center justify-between gap-4 px-4 py-3 transition hover:bg-[#F2E7D5]/60"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={dish.image}
                          alt={dish.name}
                          className="h-12 w-12 rounded-[8px] object-cover"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <VegIndicator isVeg={dish.isVeg} />
                            <span className="font-display text-sm font-bold text-[#32151D]">
                              {dish.name}
                            </span>
                          </div>
                          <span className="text-xs text-[#765D5D]">{dish.categoryLabel}</span>
                        </div>
                      </div>
                      <span className="font-display text-sm font-extrabold text-[#641B2B]">
                        ₹{dish.price}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="p-6 text-center">
                <p className="font-display text-sm font-bold text-[#32151D]">
                  No dishes matched &ldquo;{query}&rdquo;
                </p>
                <p className="mt-1 text-xs text-[#765D5D]">
                  Try searching for Biryani, Chicken 65, Paneer, or Naan.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
