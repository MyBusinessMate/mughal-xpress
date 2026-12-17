"use client";

import React from "react";
import { useStorehouse } from "@/context/StorehouseContext";

export default function StorehouseDeliveryPartnersPage() {
  const { deliveryPartners, updateDeliveryPartner } = useStorehouse();

  return (
    <div className="space-y-6">
      <div className="border-b border-[#EAEAEA] pb-5">
        <h1 className="text-xl font-semibold text-[#111111]">Delivery Partners</h1>
        <p className="mt-1 text-xs text-[#787774]">
          Global enable/disable controls and default outbound links for Swiggy, Zomato, Toing, and Magicpin.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {deliveryPartners.map((partner) => (
          <div
            key={partner.id}
            className="rounded-lg border border-[#EAEAEA] bg-white p-5 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[#111111]">{partner.displayName}</h2>
              <label className="flex items-center gap-2 text-xs font-medium">
                <input
                  type="checkbox"
                  checked={partner.enabled}
                  onChange={(e) =>
                    updateDeliveryPartner({ ...partner, enabled: e.target.checked })
                  }
                />
                {partner.enabled ? "Enabled" : "Disabled"}
              </label>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#2F3437]">
                Default Restaurant Link
              </label>
              <input
                type="url"
                value={partner.defaultLink}
                onChange={(e) =>
                  updateDeliveryPartner({ ...partner, defaultLink: e.target.value })
                }
                placeholder={`https://${partner.id}.com/...`}
                className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-xs"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
