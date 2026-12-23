"use client";

import React from "react";
import { useStorehouse } from "@/context/StorehouseContext";
import { useActiveStorehouseBrand } from "@/components/storehouse/BrandSwitcher";

export default function StorehouseActivityPage() {
  const { activity } = useStorehouse();
  const { activeBrand, brandConfig } = useActiveStorehouseBrand();

  const isWolfis = activeBrand === "wolfies-den";
  const visibleActivity = isWolfis ? [] : activity;

  return (
    <div className="space-y-6">
      <div className="border-b border-[#EAEAEA] pb-5">
        <h1 className="text-xl font-semibold text-[#111111]">
          {brandConfig.displayName} — Activity &amp; History
        </h1>
        <p className="mt-1 text-xs text-[#787774]">
          Session activity feed scoped to {brandConfig.displayName}.
        </p>
      </div>

      {visibleActivity.length === 0 ? (
        <div className="rounded-lg border border-dashed border-[#EAEAEA] bg-white p-10 text-center text-xs text-[#787774]">
          No activity recorded for {brandConfig.displayName} in this session yet.
        </div>
      ) : (
        <div className="divide-y divide-[#EAEAEA] rounded-lg border border-[#EAEAEA] bg-white">
          {visibleActivity.map((entry) => (
            <div key={entry.id} className="flex items-center justify-between px-4 py-3 text-xs">
              <div>
                <span className="font-medium text-[#111111]">{entry.action}</span>
                <span className="mx-2 text-[#EAEAEA]">·</span>
                <span className="text-[#787774]">{entry.item}</span>
              </div>
              <span className="text-[#787774]">{entry.timestamp}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
