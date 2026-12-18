"use client";

import React, { useMemo, useState } from "react";
import { useStorehouse } from "@/context/StorehouseContext";
import { ConfirmModal } from "@/components/storehouse/ConfirmModal";
import type { MediaLibraryItem } from "@/lib/storehouse/types";

export default function StorehouseMediaPage() {
  const { mediaLibrary, removeMediaItem, showToast } = useStorehouse();
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<"all" | "image" | "video">("all");
  const [toRemove, setToRemove] = useState<MediaLibraryItem | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return mediaLibrary.filter((m) => {
      if (q && !m.filename.toLowerCase().includes(q)) return false;
      if (typeFilter !== "all" && m.type !== typeFilter) return false;
      return true;
    });
  }, [mediaLibrary, query, typeFilter]);

  return (
    <div className="space-y-6">
      <div className="border-b border-[#EAEAEA] pb-5">
        <h1 className="text-xl font-semibold text-[#111111]">Media Library</h1>
        <p className="mt-1 text-xs text-[#787774]">
          Inspect website images and videos. Future Firebase Storage integration will connect here.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search filename..."
          className="w-full rounded-md border border-[#EAEAEA] bg-white px-3 py-1.5 text-xs sm:w-60"
        />
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value as "all" | "image" | "video")}
          className="rounded-md border border-[#EAEAEA] bg-white px-3 py-1.5 text-xs"
        >
          <option value="all">All Media</option>
          <option value="image">Images</option>
          <option value="video">Videos</option>
        </select>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5">
        {filtered.map((m) => (
          <div key={m.id} className="rounded-lg border border-[#EAEAEA] bg-white p-2.5 space-y-2">
            <div className="aspect-square overflow-hidden rounded bg-[#F7F6F3]">
              <img src={m.url} alt={m.filename} className="h-full w-full object-cover" />
            </div>
            <div className="truncate text-xs font-medium text-[#111111]">{m.filename}</div>
            <div className="flex items-center justify-between gap-1 text-[11px]">
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(m.filename);
                  showToast(`Copied "${m.filename}"`);
                }}
                className="rounded border border-[#EAEAEA] px-2 py-1 hover:bg-[#F7F6F3]"
              >
                Copy
              </button>
              <button
                type="button"
                onClick={() => setToRemove(m)}
                className="rounded border border-[#EAEAEA] px-2 py-1 text-[#9F2F2D] hover:bg-[#FDEBEC]"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <ConfirmModal
        open={Boolean(toRemove)}
        title="Remove Media"
        description={`Remove "${toRemove?.filename}" from the mock media library?`}
        confirmLabel="Remove"
        onConfirm={() => {
          if (toRemove) removeMediaItem(toRemove.id);
          setToRemove(null);
        }}
        onCancel={() => setToRemove(null)}
      />
    </div>
  );
}
