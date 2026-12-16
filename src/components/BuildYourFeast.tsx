"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { MENU_ITEMS } from "@/data/menu";
import { SECTION_IMAGES } from "@/data/assets";

const MAINS = MENU_ITEMS.filter((d) =>
  ["chicken-dum-biryani", "chicken-65-biryani", "mutton-ghee-roast-biryani", "paneer-butter-masala"].includes(d.id)
);
const STARTERS = MENU_ITEMS.filter((d) =>
  ["chicken-65", "chicken-tikka", "paneer-tikka", "apollo-fish"].includes(d.id)
);
const SIDES = MENU_ITEMS.filter((d) =>
  ["butter-garlic-naan", "butter-naan", "rumali-roti", "zeera-rice"].includes(d.id)
);

export function BuildYourFeast() {
  const [mainId, setMainId] = useState(MAINS[0].id);
  const [starterId, setStarterId] = useState(STARTERS[0].id);
  const [sideId, setSideId] = useState(SIDES[0].id);

  const selectedMain = MAINS.find((d) => d.id === mainId) ?? MAINS[0];
  const selectedStarter = STARTERS.find((d) => d.id === starterId) ?? STARTERS[0];
  const selectedSide = SIDES.find((d) => d.id === sideId) ?? SIDES[0];

  const total = selectedMain.price + selectedStarter.price + selectedSide.price;

  return (
    <section className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-2xl">
        <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#32151D] sm:text-4xl">
          One Dish? That&apos;s Not How We Roll.
        </h2>
        <p className="mt-2 text-base text-[#765D5D]">
          Build a feast that deserves its own table.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* 3 Selection Stages */}
        <div className="space-y-6 lg:col-span-7">
          {/* Stage 1 */}
          <div>
            <p className="mb-3 font-display text-xs font-extrabold tracking-[0.18em] text-[#641B2B] uppercase">
              FIRST PICK — Choose Your Main Dish
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {MAINS.map((dish) => {
                const active = dish.id === mainId;
                return (
                  <button
                    key={dish.id}
                    type="button"
                    onClick={() => setMainId(dish.id)}
                    className={`relative flex flex-col items-start rounded-[12px] border p-2.5 text-left transition ${
                      active
                        ? "border-[#641B2B] bg-[#641B2B] text-[#FFF9F0]"
                        : "border-[#DCC9B8] bg-[#FFF9F0] text-[#32151D] hover:border-[#641B2B]"
                    }`}
                  >
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="aspect-square w-full rounded-[8px] object-cover"
                    />
                    <span className="mt-2 line-clamp-1 font-display text-xs font-bold">
                      {dish.name}
                    </span>
                    <span className={`text-[11px] ${active ? "text-[#F2E7D5]" : "text-[#765D5D]"}`}>
                      ₹{dish.price}
                    </span>
                    {active && (
                      <span className="absolute top-3 right-3 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#FFF9F0] text-[#641B2B]">
                        <Check className="h-3 w-3" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Stage 2 */}
          <div>
            <p className="mb-3 font-display text-xs font-extrabold tracking-[0.18em] text-[#641B2B] uppercase">
              SECOND PICK — Add a Starter
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {STARTERS.map((dish) => {
                const active = dish.id === starterId;
                return (
                  <button
                    key={dish.id}
                    type="button"
                    onClick={() => setStarterId(dish.id)}
                    className={`relative flex flex-col items-start rounded-[12px] border p-2.5 text-left transition ${
                      active
                        ? "border-[#641B2B] bg-[#641B2B] text-[#FFF9F0]"
                        : "border-[#DCC9B8] bg-[#FFF9F0] text-[#32151D] hover:border-[#641B2B]"
                    }`}
                  >
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="aspect-square w-full rounded-[8px] object-cover"
                    />
                    <span className="mt-2 line-clamp-1 font-display text-xs font-bold">
                      {dish.name}
                    </span>
                    <span className={`text-[11px] ${active ? "text-[#F2E7D5]" : "text-[#765D5D]"}`}>
                      ₹{dish.price}
                    </span>
                    {active && (
                      <span className="absolute top-3 right-3 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#FFF9F0] text-[#641B2B]">
                        <Check className="h-3 w-3" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Stage 3 */}
          <div>
            <p className="mb-3 font-display text-xs font-extrabold tracking-[0.18em] text-[#641B2B] uppercase">
              THIRD PICK — Complete With Sides
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {SIDES.map((dish) => {
                const active = dish.id === sideId;
                return (
                  <button
                    key={dish.id}
                    type="button"
                    onClick={() => setSideId(dish.id)}
                    className={`relative flex flex-col items-start rounded-[12px] border p-2.5 text-left transition ${
                      active
                        ? "border-[#641B2B] bg-[#641B2B] text-[#FFF9F0]"
                        : "border-[#DCC9B8] bg-[#FFF9F0] text-[#32151D] hover:border-[#641B2B]"
                    }`}
                  >
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="aspect-square w-full rounded-[8px] object-cover"
                    />
                    <span className="mt-2 line-clamp-1 font-display text-xs font-bold">
                      {dish.name}
                    </span>
                    <span className={`text-[11px] ${active ? "text-[#F2E7D5]" : "text-[#765D5D]"}`}>
                      ₹{dish.price}
                    </span>
                    {active && (
                      <span className="absolute top-3 right-3 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#FFF9F0] text-[#641B2B]">
                        <Check className="h-3 w-3" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Live Feast Composition Preview */}
        <div className="flex flex-col justify-between rounded-[22px] border border-[#DCC9B8] bg-[#FFF9F0] p-6 lg:col-span-5">
          <div>
            <div className="aspect-[3/2] overflow-hidden rounded-[16px]">
              <img
                src={SECTION_IMAGES.foodPlatter}
                alt="Mughal Xpress Feast Platter"
                className="h-full w-full object-cover"
              />
            </div>

            <h3 className="mt-5 font-display text-xl font-extrabold text-[#32151D]">
              Your Table Lineup
            </h3>
            <ul className="mt-3 divide-y divide-[#DCC9B8]/60 text-sm">
              <li className="flex items-center justify-between py-2.5">
                <span className="font-medium text-[#32151D]">{selectedMain.name}</span>
                <span className="font-bold text-[#641B2B]">₹{selectedMain.price}</span>
              </li>
              <li className="flex items-center justify-between py-2.5">
                <span className="font-medium text-[#32151D]">{selectedStarter.name}</span>
                <span className="font-bold text-[#641B2B]">₹{selectedStarter.price}</span>
              </li>
              <li className="flex items-center justify-between py-2.5">
                <span className="font-medium text-[#32151D]">{selectedSide.name}</span>
                <span className="font-bold text-[#641B2B]">₹{selectedSide.price}</span>
              </li>
            </ul>
          </div>

          <div className="mt-6 border-t border-[#DCC9B8] pt-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold tracking-wider text-[#765D5D] uppercase">
                Combined Menu Total
              </span>
              <span className="font-display text-2xl font-extrabold text-[#641B2B]">₹{total}</span>
            </div>
            <Link
              href="/menu/combos"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#641B2B] px-6 py-3 font-display text-xs font-bold tracking-wider text-[#FFF9F0] uppercase transition hover:bg-[#8E3347]"
            >
              EXPLORE COMBINATIONS <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
