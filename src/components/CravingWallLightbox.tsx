"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { SECTION_IMAGES } from "@/data/assets";

const GALLERY_ITEMS = [
  {
    src: SECTION_IMAGES.foodPlatter,
    alt: "Complete Mughal Xpress Biryani Feast Platter",
    caption: "MADE TO BE CRAVED.",
    aspect: "aspect-[3/2]",
  },
  {
    src: SECTION_IMAGES.behindTheHandi,
    alt: "Steaming Biryani Handi",
    caption: "NO SHARING. JUST SAYING.",
    aspect: "aspect-[4/5]",
  },
  {
    src: SECTION_IMAGES.foodPreparation,
    alt: "Kitchen preparation at Mughal Xpress",
    caption: "GOOD FOOD. GREAT MOOD.",
    aspect: "aspect-[3/2]",
  },
  {
    src: SECTION_IMAGES.spicePreparation,
    alt: "Freshly ground spices",
    caption: "THIS IS YOUR SIGN.",
    aspect: "aspect-[4/5]",
  },
  {
    src: SECTION_IMAGES.finalServe,
    alt: "Final serve of signature biryani",
    caption: "MADE TO BE CRAVED.",
    aspect: "aspect-[3/2]",
  },
  {
    src: SECTION_IMAGES.restaurantAtmosphere,
    alt: "Mughal Xpress dining atmosphere",
    caption: "GOOD FOOD. GREAT MOOD.",
    aspect: "aspect-[4/5]",
  },
];

export function CravingWallLightbox() {
  const [selected, setSelected] = useState<(typeof GALLERY_ITEMS)[number] | null>(null);

  return (
    <section className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="font-display text-xs font-extrabold tracking-[0.2em] text-[#641B2B] uppercase">
            The Craving Wall
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#32151D] sm:text-4xl">
            Made To Be Craved.
          </h2>
        </div>
        <p className="text-sm text-[#765D5D]">Tap any frame to view full size.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {GALLERY_ITEMS.map((item, idx) => {
          const tilt = idx % 2 === 0 ? "-rotate-1 hover:rotate-0" : "rotate-1 hover:rotate-0";
          return (
            <button
              key={idx}
              type="button"
              onClick={() => setSelected(item)}
              className={`group relative block w-full overflow-hidden rounded-[8px] border-[6px] border-[#32151D] bg-[#32151D] p-1 text-left shadow-xl transition-transform duration-300 ${tilt}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-[4px] object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="px-2 pt-2.5 pb-1.5">
                <span className="font-hand text-lg font-bold text-[#FFF9F0]">
                  {item.caption}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#32151D]/90 p-4 backdrop-blur-sm"
        >
          <div
            className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-[22px] bg-[#FFF9F0]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close lightbox"
              className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#32151D] text-[#FFF9F0]"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={selected.src}
              alt={selected.alt}
              className="max-h-[80vh] w-full object-contain"
            />
            <div className="bg-[#FFF9F0] px-5 py-3">
              <p className="font-display text-xs font-extrabold tracking-[0.18em] text-[#641B2B] uppercase">
                {selected.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
