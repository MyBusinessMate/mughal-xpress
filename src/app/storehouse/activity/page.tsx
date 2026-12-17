"use client";

import React from "react";
import { useStorehouse } from "@/context/StorehouseContext";

export default function StorehouseActivityPage() {
  const { activity } = useStorehouse();

  return (
    <div className="space-y-6">
      <div className="border-b border-[#EAEAEA] pb-5">
        <h1 className="text-xl font-semibold text-[#111111]">Activity & History</h1>
        <p className="mt-1 text-xs text-[#787774]">
          Prototype session activity feed. Permanent audit logging will be added with Firebase.
        </p>
      </div>

      <div className="rounded-lg border border-[#EAEAEA] bg-white divide-y divide-[#EAEAEA]">
        {activity.map((entry) => (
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
    </div>
  );
}
