"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import {
  WOLFIES_GALLERY_ITEMS,
  type WolfiesGalleryItem,
} from "@/components/WolfiesDenGallery";
import { CloudinaryUploader } from "@/components/storehouse/CloudinaryUploader";
import {
  listBrandDocs,
  upsertBrandDoc,
  deleteBrandDoc,
} from "@/lib/storehouse/repositories/brand.repository";
import { isFirebaseConfigured } from "@/lib/firebase/client";

export default function StorehouseGalleryPage() {
  const [items, setItems] = useState<WolfiesGalleryItem[]>(WOLFIES_GALLERY_ITEMS);
  const [caption, setCaption] = useState("");
  const [tag, setTag] = useState("INSTAGRAM");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isFirebaseConfigured()) return;
    listBrandDocs<WolfiesGalleryItem>("wolfies-den", "gallery")
      .then((docs) => {
        if (docs.length > 0) setItems(docs);
      })
      .catch(() => {
        // Fallback to seed items cleanly
      });
  }, []);

  const handleUploaded = async (url: string) => {
    setError(null);
    const id = `gal-${Date.now()}`;
    const next: WolfiesGalleryItem = {
      id,
      image: url,
      caption: caption.trim() || "WOLFI'S DEN MOMENT",
      tag: tag.trim().toUpperCase() || "GALLERY",
      layoutClass: "lg:top-6 lg:left-[2%] lg:w-56 lg:-rotate-3 z-10",
      tone: "photo",
    };
    try {
      if (isFirebaseConfigured()) {
        await upsertBrandDoc("wolfies-den", "gallery", id, next);
      }
      setItems((prev) => [next, ...prev]);
      setCaption("");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to save gallery image to Firestore."
      );
    }
  };

  const handleRemove = async (id: string) => {
    try {
      if (isFirebaseConfigured()) {
        await deleteBrandDoc("wolfies-den", "gallery", id);
      }
      setItems((prev) => prev.filter((x) => x.id !== id));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to remove gallery image from Firestore."
      );
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-[#EAEAEA] pb-5 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-semibold text-[#111111]">Gallery Management</h1>
          <p className="mt-1 text-xs text-[#787774]">
            Images upload to Cloudinary; metadata saves to Firestore (<code>brands/wolfies-den/gallery</code>).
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

      {/* Add New Gallery Image via Cloudinary */}
      <div className="grid gap-3 rounded-lg border border-[#EAEAEA] bg-white p-4 sm:grid-cols-3 sm:items-end">
        <div>
          <label className="block text-xs font-medium text-[#2F3437]">Caption</label>
          <input
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="e.g. Friday Rooftop Crowd"
            className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-xs"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#2F3437]">Tag</label>
          <input
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            placeholder="INSTAGRAM / EVENTS"
            className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-xs uppercase"
          />
        </div>
        <CloudinaryUploader
          folder="wolfies-den/gallery"
          label="Upload Gallery Image"
          accept="image/jpeg,image/png,image/webp,image/avif"
          onUploaded={(res) => handleUploaded(res.url)}
        />
      </div>

      {error && (
        <p className="rounded-md bg-[#FDEBEC] px-3 py-2 text-xs text-[#9F2F2D]">{error}</p>
      )}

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
                onClick={() => handleRemove(item.id)}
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
