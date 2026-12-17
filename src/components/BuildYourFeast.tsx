"use client";

import { useState } from "react";
import { Plus, Minus, Trash2 } from "lucide-react";
import { MENU_ITEMS, DishItem } from "@/data/menu";
import { ReceiptBill } from "./ReceiptBill";

const FEAST_POOL: DishItem[] = MENU_ITEMS.filter((d) =>
  [
    "chicken-dum-biryani",
    "chicken-65-biryani",
    "mutton-ghee-roast-biryani",
    "chicken-65",
    "chicken-tikka",
    "apollo-fish",
    "paneer-tikka",
    "butter-garlic-naan",
    "butter-naan",
    "zeera-rice",
  ].includes(d.id)
);

export function BuildYourFeast() {
  const [cart, setCart] = useState<Record<string, number>>({
    "chicken-dum-biryani": 1,
    "chicken-65": 1,
    "butter-garlic-naan": 2,
  });

  const addDish = (id: string) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const removeDish = (id: string) => {
    setCart((prev) => {
      const next = { ...prev };
      if (!next[id]) return prev;
      if (next[id] <= 1) delete next[id];
      else next[id] -= 1;
      return next;
    });
  };

  const clearFeast = () => setCart({});

  const selectedItems = FEAST_POOL.filter((d) => (cart[d.id] || 0) > 0).map((d) => ({
    dish: d,
    qty: cart[d.id],
    subtotal: d.price * cart[d.id],
  }));

  const total = selectedItems.reduce((sum, item) => sum + item.subtotal, 0);

  return (
    <section className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-2xl">
        <span className="font-hand text-2xl font-bold text-[#641B2B]">
          build your own feast
        </span>
        <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#32151D] sm:text-4xl">
          One Dish? That&apos;s Not How We Roll.
        </h2>
        <p className="mt-2 text-base text-[#765D5D]">
          Pick dishes on the left, plate your table, and watch your live feast bill update.
        </p>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-12">
        {/* LEFT: Interactive Dish Picker + Live Table */}
        <div className="space-y-6 lg:col-span-7">
          {/* Live Table Preview */}
          <div className="rounded-[24px] border-2 border-[#DCC9B8] bg-[#3D101C] p-5 text-[#FFF9F0] shadow-inner">
            <div className="flex items-center justify-between">
              <span className="font-display text-xs font-extrabold tracking-widest text-[#F2E7D5] uppercase">
                Your Table ({selectedItems.reduce((s, i) => s + i.qty, 0)} items)
              </span>
              {selectedItems.length > 0 && (
                <button
                  type="button"
                  onClick={clearFeast}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#DCC9B8] hover:text-white"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Clear Table
                </button>
              )}
            </div>

            {selectedItems.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-3">
                {selectedItems.map(({ dish, qty }) => (
                  <div
                    key={dish.id}
                    className="flex items-center gap-2 rounded-full border border-[#8E3347] bg-[#641B2B] py-1 pr-3 pl-1"
                  >
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="h-8 w-8 rounded-full object-cover"
                    />
                    <span className="text-xs font-bold">
                      {qty}× {dish.name}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-xs text-[#DCC9B8]">
                Your table is empty. Tap + on any dish below to add it.
              </p>
            )}
          </div>

          {/* Dish Picker Grid */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {FEAST_POOL.slice(0, 6).map((dish) => {
              const qty = cart[dish.id] || 0;
              return (
                <div
                  key={dish.id}
                  className={`flex flex-col justify-between rounded-[16px] border p-3 transition ${
                    qty > 0
                      ? "border-[#641B2B] bg-[#FFF9F0] shadow-sm"
                      : "border-[#DCC9B8] bg-[#FFF9F0]/80"
                  }`}
                >
                  <div>
                    <img
                      src={dish.image}
                      alt={dish.name}
                      loading="lazy"
                      className="aspect-[4/3] w-full rounded-[10px] object-cover"
                    />
                    <h3 className="mt-2 line-clamp-1 font-display text-xs font-extrabold text-[#32151D]">
                      {dish.name}
                    </h3>
                    <p className="text-xs font-bold text-[#641B2B]">₹{dish.price}</p>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    {qty > 0 ? (
                      <div className="flex w-full items-center justify-between rounded-full bg-[#641B2B] px-2 py-1 text-[#FFF9F0]">
                        <button
                          type="button"
                          onClick={() => removeDish(dish.id)}
                          aria-label={`Remove ${dish.name}`}
                          className="inline-flex h-6 w-6 items-center justify-center rounded-full hover:bg-[#8E3347]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="font-display text-xs font-extrabold">{qty}</span>
                        <button
                          type="button"
                          onClick={() => addDish(dish.id)}
                          aria-label={`Add another ${dish.name}`}
                          className="inline-flex h-6 w-6 items-center justify-center rounded-full hover:bg-[#8E3347]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => addDish(dish.id)}
                        className="inline-flex w-full items-center justify-center gap-1 rounded-full border border-[#641B2B] py-1.5 font-display text-[11px] font-extrabold text-[#641B2B] uppercase transition hover:bg-[#641B2B] hover:text-[#FFF9F0]"
                      >
                        <Plus className="h-3.5 w-3.5" /> Add
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT: Consistent Serrated Paper Receipt Bill */}
        <div className="flex justify-center lg:col-span-5">
          <ReceiptBill
            items={selectedItems.map(({ dish, qty, subtotal }) => ({
              id: dish.id,
              label: `${qty}x ${dish.name}`,
              amount: subtotal,
            }))}
            total={total}
          />
        </div>
      </div>
    </section>
  );
}
