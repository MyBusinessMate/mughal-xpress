"use client";

import { useState } from "react";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import {
  WOLFIES_GALLERY_ITEMS,
  type WolfiesGalleryItem,
} from "@/components/WolfiesDenGallery";

export default function StorehouseGalleryPage() {
  const [items, setItems] = useState<WolfiesGalleryItem[]>(WOLFIES_GALLERY_ITEMS);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-[#EAEAEA] pb-5 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-semibold text-[#111111]">Gallery Management</h1>
          <p className="mt-1 text-xs text-[#787774]">
            Curate Wolfi&apos;s Den Instagram, rooftop, and event collage moments. Prototype
            state (in-memory only).
          </p>
        </div>
        <Link
          href="/#gallery"
          target="_blank"
          className="rounded-md border border-[#EAEAEA] bg-white px-3.5 py-2 text-xs font-medium text-[#2F3437] hover:bg-[#F7F6F3]"
        >
          Preview Gallery ↗
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="overflow-hidden rounded-lg border border-[#EAEAEA] bg-white"
          >
            <div className="aspect-[4/3] overflow-hidden bg-black">
              <img
                src={item.image}
                alt={item.caption}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex items-center justify-between gap-2 p-3">
              <div>
                <p className="text-[10px] font-bold tracking-wider text-[#8B0000] uppercase">
                  {item.tag}
                </p>
                <p className="text-xs font-medium text-[#111111]">{item.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setItems((prev) => prev.filter((x) => x.id !== item.id))}
                className="rounded border border-[#EAEAEA] p-1.5 text-[#9F2F2D] hover:bg-[#FDEBEC]"
                aria-label={`Remove ${item.caption}`}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
