"use client";

import React, { useState } from "react";
import { useStorehouse } from "@/context/StorehouseContext";
import type { DealOfDayBanner } from "@/lib/storehouse/types";
import { ConfirmModal } from "@/components/storehouse/ConfirmModal";
import { SECTION_IMAGES } from "@/data/assets";

export default function StorehouseDealOfDayPage() {
  const { dealBanners, saveDealBanner, removeDealBanner } = useStorehouse();
  const [editing, setEditing] = useState<DealOfDayBanner | null>(null);
  const [toRemove, setToRemove] = useState<DealOfDayBanner | null>(null);

  const startNew = () => {
    setEditing({
      id: `deal-${Date.now()}`,
      title: "",
      shortDescription: "",
      desktopImage: SECTION_IMAGES.foodPlatter,
      mobileImage: SECTION_IMAGES.foodPlatter,
      destinationUrl: "/menu/biryani/chicken-65-biryani",
      altText: "",
      active: true,
      startDate: "2026-01-01",
      endDate: "2026-12-31",
      isDraft: false,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-[#EAEAEA] pb-5 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-semibold text-[#111111]">Deal of the Day</h1>
          <p className="mt-1 text-xs text-[#787774]">
            Manage promotional banners, schedules, and destination links.
          </p>
        </div>
        <button
          type="button"
          onClick={startNew}
          className="rounded-md bg-[#641B2B] px-4 py-2 text-xs font-medium text-white hover:bg-[#4e1421]"
        >
          + Add Banner
        </button>
      </div>

      {editing && (
        <div className="rounded-lg border border-[#EAEAEA] bg-white p-5 space-y-4">
          <h2 className="text-sm font-semibold text-[#111111]">
            {editing.title ? `Edit: ${editing.title}` : "New Deal Banner"}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-[#2F3437]">Banner Title</label>
              <input
                type="text"
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#2F3437]">Destination URL</label>
              <input
                type="text"
                value={editing.destinationUrl}
                onChange={(e) => setEditing({ ...editing, destinationUrl: e.target.value })}
                className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#2F3437]">Start Date</label>
              <input
                type="date"
                value={editing.startDate}
                onChange={(e) => setEditing({ ...editing, startDate: e.target.value })}
                className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#2F3437]">End Date</label>
              <input
                type="date"
                value={editing.endDate}
                onChange={(e) => setEditing({ ...editing, endDate: e.target.value })}
                className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 text-xs">
              <input
                type="checkbox"
                checked={editing.active}
                onChange={(e) => setEditing({ ...editing, active: e.target.checked })}
              />
              Active
            </label>
            <label className="flex items-center gap-2 text-xs">
              <input
                type="checkbox"
                checked={editing.isDraft}
                onChange={(e) => setEditing({ ...editing, isDraft: e.target.checked })}
              />
              Save as Draft
            </label>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                saveDealBanner(editing);
                setEditing(null);
              }}
              className="rounded-md bg-[#641B2B] px-4 py-2 text-xs font-medium text-white"
            >
              Save Banner
            </button>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded-md border border-[#EAEAEA] px-4 py-2 text-xs"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {dealBanners.length === 0 ? (
          <div className="rounded-lg border border-[#EAEAEA] bg-white p-8 text-center text-xs text-[#787774]">
            No banners configured yet.
          </div>
        ) : (
          dealBanners.map((b) => (
            <div
              key={b.id}
              className="flex flex-col justify-between gap-4 rounded-lg border border-[#EAEAEA] bg-white p-4 sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-4">
                <img
                  src={b.desktopImage}
                  alt={b.altText || b.title}
                  className="h-14 w-24 rounded object-cover"
                />
                <div>
                  <div className="text-sm font-semibold text-[#111111]">{b.title}</div>
                  <div className="text-xs text-[#787774]">
                    {b.startDate} → {b.endDate} · {b.active ? "Active" : "Hidden"}
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setEditing(b)}
                  className="rounded border border-[#EAEAEA] px-3 py-1.5 text-xs font-medium"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => saveDealBanner({ ...b, active: !b.active })}
                  className="rounded border border-[#EAEAEA] px-3 py-1.5 text-xs"
                >
                  {b.active ? "Hide" : "Unhide"}
                </button>
                <button
                  type="button"
                  onClick={() => setToRemove(b)}
                  className="rounded border border-[#EAEAEA] px-3 py-1.5 text-xs text-[#9F2F2D]"
                >
                  Remove
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <ConfirmModal
        open={Boolean(toRemove)}
        title="Remove Banner"
        description={`Remove "${toRemove?.title}" from Deal of the Day?`}
        confirmLabel="Remove"
        onConfirm={() => {
          if (toRemove) removeDealBanner(toRemove.id);
          setToRemove(null);
        }}
        onCancel={() => setToRemove(null)}
      />
    </div>
  );
}
