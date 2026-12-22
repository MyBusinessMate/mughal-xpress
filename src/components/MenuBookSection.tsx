"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { CATEGORIES, DishItem, getDishesByCategory } from "@/data/menu";
import { VegIndicator } from "./ProductCard";
import { HardcoverMenu } from "./HardcoverMenu";

export function MenuBookSection({
  onSelectDish,
}: {
  onSelectDish?: (dish: DishItem) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [pageIdx, setPageIdx] = useState(0);

  const totalPages = CATEGORIES.length;
  const currentCat = CATEGORIES[pageIdx];
  const currentDishes = getDishesByCategory(currentCat.slug);

  const nextPage = () => setPageIdx((p) => (p + 1) % totalPages);
  const prevPage = () => setPageIdx((p) => (p - 1 + totalPages) % totalPages);

  return (
    <section className="bg-[#0D0B0D] py-16 text-[#F6EFE3] sm:py-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            /* CLOSED HARDCOVER MENU BOOK */
            <motion.div
              key="closed-book"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center"
            >
              <HardcoverMenu
                brandTitle="Mughal"
                brandSubtitle="Xpress"
                menuLabel="The Master Menu"
                locationText="Good Food · Great Mood"
                footerText="MUGHAL XPRESS"
                onOpen={() => setIsOpen(true)}
              />
            </motion.div>
          ) : (
            /* OPEN INTERACTIVE MENU BOOK (Parchment Spread + Leather Frame + Center Spine) */
            <motion.div
              key="open-book"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.3 }}
              className="mx-auto max-w-5xl rounded-[18px] bg-[#2e1307] p-3 shadow-[0_30px_70px_rgba(0,0,0,0.9)] sm:p-5"
            >
              <div className="overflow-hidden rounded-[12px] border border-[#c59b57]/50 bg-[#FBF7EF] text-[#000000]">
                {/* Book Top Bar */}
                <div className="flex items-center justify-between border-b border-[#c59b57]/40 bg-[#2e1307] px-5 py-3 text-[#f5efe6]">
                  <span className="font-display text-xs font-extrabold tracking-widest text-[#d4a85d] uppercase">
                    Mughal Xpress • Page {pageIdx + 1} of {totalPages}
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close Menu Book"
                    className="inline-flex items-center gap-1 rounded-full border border-[#c59b57]/50 bg-[#000000] px-3 py-1 text-xs font-bold text-[#f5efe6] hover:bg-[#F30805]"
                  >
                    <X className="h-3.5 w-3.5" /> Close Book
                  </button>
                </div>

                {/* Book Spread with Center Spine Shadow */}
                <div className="relative grid md:grid-cols-12">
                  {/* Center Spine Crease (Desktop) */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-[41.666%] z-10 hidden w-8 -translate-x-1/2 bg-gradient-to-r from-transparent via-black/15 to-transparent md:block"
                  />

                  {/* Left Page: Category Showcase */}
                  <div className="flex flex-col justify-between border-b border-[#D4AF37] bg-[#F6EFE2] p-6 md:col-span-5 md:border-r md:border-b-0 sm:p-8">
                    <div>
                      <span className="font-display text-[11px] font-extrabold tracking-[0.2em] text-[#C90603] uppercase">
                        Chapter 0{pageIdx + 1}
                      </span>
                      <h3 className="mt-2 font-display text-3xl font-black text-[#000000]">
                        {currentCat.name}
                      </h3>
                      <div className="my-3 h-px w-12 bg-[#c59b57]" />
                      <p className="text-sm text-[#765D5D]">{currentCat.description}</p>
                    </div>

                    <div className="mt-6 aspect-[4/3] overflow-hidden rounded-[12px] border border-[#c59b57]/40 bg-[#F6EFE3] p-1.5 shadow-sm">
                      <img
                        src={currentCat.image}
                        alt={currentCat.name}
                        className="h-full w-full rounded-[8px] object-cover"
                      />
                    </div>
                  </div>

                  {/* Right Page: Dish Listings */}
                  <div className="flex flex-col justify-between bg-[#FBF7EF] p-6 md:col-span-7 sm:p-8">
                    <ul className="divide-y divide-[#D4AF37]/70">
                      {currentDishes.map((dish) => (
                        <li key={dish.id} className="py-3">
                          <button
                            type="button"
                            onClick={() => onSelectDish?.(dish)}
                            className="flex w-full items-center justify-between gap-3 text-left transition hover:text-[#F30805]"
                          >
                            <div className="flex items-center gap-2.5">
                              <VegIndicator isVeg={dish.isVeg} />
                              <span className="font-display text-sm font-bold text-[#000000]">
                                {dish.name}
                              </span>
                            </div>
                            <span className="shrink-0 font-display text-sm font-extrabold text-[#F30805]">
                              {dish.portions
                                ? `₹${dish.portions[0].price} / ₹${dish.portions[1].price}`
                                : `₹${dish.price}`}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>

                    {/* Page Navigation */}
                    <div className="mt-6 flex items-center justify-between border-t border-[#D4AF37] pt-4">
                      <button
                        type="button"
                        onClick={prevPage}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37] bg-[#EDE0CB] px-4 py-2 font-display text-xs font-bold text-[#000000] hover:border-[#F30805]"
                      >
                        <ChevronLeft className="h-4 w-4" /> Prev
                      </button>
                      <span className="text-xs font-bold text-[#765D5D]">
                        {currentCat.shortName}
                      </span>
                      <button
                        type="button"
                        onClick={nextPage}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#F30805] px-4 py-2 font-display text-xs font-bold text-[#F6EFE3] hover:bg-[#C90603]"
                      >
                        Next <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
