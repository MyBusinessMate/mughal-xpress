"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SECTION_IMAGES } from "@/data/assets";
import { isFirebaseConfigured } from "@/lib/firebase/client";
import { listBrandDocs } from "@/lib/storehouse/repositories/brand.repository";

export interface WolfiesGalleryItem {
  id: string;
  image: string;
  caption: string;
  tag: string;
  /** Desktop collage positioning & rotation classes */
  layoutClass: string;
  /** Optional crimson overlay card style matching the zine reference */
  tone?: "photo" | "crimson";
}

/**
 * Add real WOLFI'S Den Instagram, rooftop, live music, and event photos here.
 */
export const WOLFIES_GALLERY_ITEMS: WolfiesGalleryItem[] = [
  {
    id: "rooftop-ambience",
    image: SECTION_IMAGES.restaurantAtmosphere,
    caption: "ROOFTOP NIGHTS",
    tag: "AMBIENCE",
    layoutClass: "lg:top-6 lg:left-[2%] lg:w-56 lg:-rotate-6 z-10",
    tone: "photo",
  },
  {
    id: "live-energy",
    image: SECTION_IMAGES.devilsDenMascot,
    caption: "AFTER DARK AT THE DEN",
    tag: "COMMUNITY",
    layoutClass: "lg:top-16 lg:left-[18%] lg:w-52 lg:rotate-3 z-20",
    tone: "crimson",
  },
  {
    id: "signature-spread",
    image: SECTION_IMAGES.foodPlatter,
    caption: "GOOD FOOD. LOUD NIGHTS.",
    tag: "EVENTS",
    layoutClass: "lg:top-0 lg:left-[38%] lg:w-60 lg:-rotate-2 z-10",
    tone: "photo",
  },
  {
    id: "crafted-fresh",
    image: SECTION_IMAGES.foodPreparation,
    caption: "BEHIND THE SCENES",
    tag: "KITCHEN",
    layoutClass: "lg:top-10 lg:right-[16%] lg:w-56 lg:rotate-6 z-20",
    tone: "photo",
  },
  {
    id: "pour-culture",
    image: SECTION_IMAGES.devilsDenIcedCoffee,
    caption: "POURED COLD. SERVED LOUD.",
    tag: "INSTAGRAM",
    layoutClass: "lg:top-20 lg:right-[2%] lg:w-52 lg:-rotate-3 z-10",
    tone: "crimson",
  },
  {
    id: "dessert-drop",
    image: "/images/wd-menu-images/double-crispy-chicken-cheese-burger.png",
    caption: "LATE-NIGHT BITES",
    tag: "ROOFTOP",
    layoutClass: "lg:bottom-2 lg:left-[30%] lg:w-52 lg:rotate-2 z-30",
    tone: "photo",
  },
];

export function WolfiesDenGallery() {
  const [items, setItems] = useState<WolfiesGalleryItem[]>(WOLFIES_GALLERY_ITEMS);

  useEffect(() => {
    if (!isFirebaseConfigured()) return;
    listBrandDocs<WolfiesGalleryItem>("wolfies-den", "gallery")
      .then((docs) => {
        if (docs.length > 0) setItems(docs);
      })
      .catch(() => {
        // Fallback to seed gallery cleanly
      });
  }, []);

  return (
    <section
      id="gallery"
      className="relative my-10 overflow-hidden bg-[#F2EFEA] py-20 text-[#0D0B0D] sm:py-28"
    >
      {/* Subtle Top & Bottom Torn-Edge SVG Feel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-6 bg-black"
        style={{
          clipPath:
            "polygon(0 0, 100% 0, 100% 40%, 94% 90%, 88% 35%, 81% 95%, 74% 30%, 67% 85%, 60% 25%, 52% 90%, 45% 30%, 38% 85%, 30% 35%, 23% 95%, 15% 30%, 8% 88%, 0 40%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-black"
        style={{
          clipPath:
            "polygon(0 60%, 8% 12%, 15% 70%, 23% 5%, 30% 65%, 38% 15%, 45% 70%, 52% 10%, 60% 75%, 67% 15%, 74% 70%, 81% 5%, 88% 65%, 94% 10%, 100% 60%, 100% 100%, 0 100%)",
        }}
      />

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Eyebrow */}
        <div className="flex items-center justify-center gap-3 text-center">
          <span aria-hidden="true" className="h-px w-10 bg-[#8B0000]/50" />
          <span className="font-wolf-body text-[11px] font-extrabold tracking-[0.26em] text-[#8B0000] uppercase">
            Instagram · Events · Rooftop Moments
          </span>
          <span aria-hidden="true" className="h-px w-10 bg-[#8B0000]/50" />
        </div>

        {/* Giant Background Watermark Title */}
        <div
          aria-hidden="true"
          className="pointer-events-none mt-4 select-none text-center font-wolf-display text-6xl leading-[0.88] tracking-tight text-black/[0.09] sm:text-8xl lg:text-[138px]"
        >
          Life At The Den
        </div>

        {/* Scattered Polaroid / Zine Collage */}
        <div className="relative mx-auto mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:-mt-20 lg:block lg:h-[430px] lg:max-w-[1160px]">
          {items.map((item) => {
            const isCrimson = item.tone === "crimson";
            return (
              <div
                key={item.id}
                className={`group relative transition-all duration-300 hover:z-40 hover:scale-105 lg:absolute lg:hover:rotate-0 ${item.layoutClass}`}
              >
                <div
                  className={`overflow-hidden border p-2.5 shadow-[0_18px_36px_rgba(0,0,0,0.22)] ${
                    isCrimson
                      ? "border-[#8B0000] bg-[#8B0000] text-white"
                      : "border-black/15 bg-white text-[#0D0B0D]"
                  }`}
                >
                  <div className="relative aspect-[4/4.2] overflow-hidden bg-black">
                    <img
                      src={item.image}
                      alt={item.caption}
                      loading="lazy"
                      className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                        isCrimson ? "opacity-75 mix-blend-luminosity" : ""
                      }`}
                    />
                  </div>
                  <div className="pt-2.5 pb-1">
                    <span
                      className={`block font-wolf-body text-[9px] font-extrabold tracking-[0.2em] uppercase ${
                        isCrimson ? "text-white/80" : "text-[#8B0000]"
                      }`}
                    >
                      {item.tag}
                    </span>
                    <p className="mt-0.5 font-wolf-accent text-sm leading-tight uppercase sm:text-base">
                      {item.caption}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer CTA */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 lg:mt-6">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#8B0000] px-6 py-3 font-wolf-body text-xs font-extrabold tracking-[0.16em] text-white uppercase transition hover:bg-black"
          >
            <img src="/instagram.svg" alt="" className="h-3.5 w-3.5 invert" /> Follow @WolfisDen
          </a>
          <Link
            href="/wolfies-den/events"
            className="inline-flex items-center gap-2 rounded-full border border-black/30 bg-white px-6 py-3 font-wolf-body text-xs font-extrabold tracking-[0.16em] text-black uppercase transition hover:border-[#8B0000] hover:text-[#8B0000]"
          >
            See Events <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
