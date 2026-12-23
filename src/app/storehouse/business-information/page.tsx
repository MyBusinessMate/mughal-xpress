"use client";

import React, { useState } from "react";
import { useStorehouse } from "@/context/StorehouseContext";
import { useActiveStorehouseBrand } from "@/components/storehouse/BrandSwitcher";

export default function StorehouseBusinessInfoPage() {
  const { businessInfo, updateBusinessInfo } = useStorehouse();
  const { brandConfig } = useActiveStorehouseBrand();
  const [form, setForm] = useState(businessInfo);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateBusinessInfo(form);
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-[#EAEAEA] pb-5 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-semibold text-[#111111]">
            {brandConfig.displayName} — Business Information
          </h1>
          <p className="mt-1 text-xs text-[#787774]">
            Centralized contact, location, hours, and social profiles for {brandConfig.displayName}.
          </p>
        </div>
        <button
          type="submit"
          className="rounded-md bg-[#F30805] px-4 py-2 text-xs font-medium text-white hover:bg-[#4e1421]"
        >
          Save Changes
        </button>
      </div>

      <section className="rounded-lg border border-[#EAEAEA] bg-white p-5 space-y-4">
        <h2 className="text-sm font-semibold text-[#111111]">Basic Information</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-[#2F3437]">Business Name</label>
            <input
              type="text"
              value={form.businessName}
              onChange={(e) => setForm({ ...form, businessName: e.target.value })}
              className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#2F3437]">Website URL</label>
            <input
              type="url"
              value={form.websiteUrl}
              onChange={(e) => setForm({ ...form, websiteUrl: e.target.value })}
              className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-sm"
            />
          </div>
        </div>
      </section>

      <section className="rounded-lg border border-[#EAEAEA] bg-white p-5 space-y-4">
        <h2 className="text-sm font-semibold text-[#111111]">Contact Information</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-[#2F3437]">Primary Phone</label>
            <input
              type="text"
              value={form.primaryPhone}
              onChange={(e) => setForm({ ...form, primaryPhone: e.target.value })}
              className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#2F3437]">Business Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#2F3437]">WhatsApp Number</label>
            <input
              type="text"
              value={form.whatsappNumber}
              onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
              className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-sm"
            />
          </div>
        </div>
      </section>

      <section id="location" className="rounded-lg border border-[#EAEAEA] bg-white p-5 space-y-4">
        <h2 className="text-sm font-semibold text-[#111111]">Location & Hours</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-[#2F3437]">Address Line 1</label>
            <input
              type="text"
              value={form.addressLine1}
              onChange={(e) => setForm({ ...form, addressLine1: e.target.value })}
              className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#2F3437]">City</label>
            <input
              type="text"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#2F3437]">Opening Hours</label>
            <input
              type="text"
              value={form.openingHours}
              onChange={(e) => setForm({ ...form, openingHours: e.target.value })}
              className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#2F3437]">Google Maps URL</label>
            <input
              type="url"
              value={form.googleMapsUrl}
              onChange={(e) => setForm({ ...form, googleMapsUrl: e.target.value })}
              className="mt-1 w-full rounded-md border border-[#EAEAEA] px-3 py-2 text-sm"
            />
          </div>
        </div>
      </section>
    </form>
  );
}
