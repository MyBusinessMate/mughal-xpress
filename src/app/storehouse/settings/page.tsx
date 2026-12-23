"use client";

import { useActiveStorehouseBrand } from "@/components/storehouse/BrandSwitcher";

export default function StorehouseSettingsPage() {
  const { brandConfig } = useActiveStorehouseBrand();

  return (
    <div className="space-y-6">
      <div className="border-b border-[#EAEAEA] pb-5">
        <h1 className="text-xl font-semibold text-[#111111]">General Settings</h1>
        <p className="mt-1 text-xs text-[#787774]">
          Brand configuration, enabled modules, and current prototype environment status.
        </p>
      </div>

      {/* Prototype Status Banner */}
      <div className="rounded-lg border border-[#D4AF37]/60 bg-[#FFFBF0] p-4 text-xs text-[#2F3437]">
        <p className="font-semibold text-[#111111]">Development / Prototype Mode</p>
        <ul className="mt-2 grid gap-1 sm:grid-cols-2">
          <li>• Data mode: Mock / In-memory React state</li>
          <li>• Firebase: Not connected</li>
          <li>• Authentication: Not configured (open prototype)</li>
          <li>• File storage: Local preview only</li>
        </ul>
      </div>

      {/* Active Brand Settings */}
      <div className="rounded-lg border border-[#EAEAEA] bg-white p-5">
        <div className="flex items-center gap-3">
          <img
            src={brandConfig.icon}
            alt={brandConfig.displayName}
            className="h-10 w-10 rounded-full object-cover"
          />
          <div>
            <h2 className="text-sm font-semibold text-[#111111]">
              {brandConfig.displayName}
            </h2>
            <p className="text-xs text-[#787774]">{brandConfig.description}</p>
          </div>
        </div>

        <dl className="mt-5 grid gap-4 border-t border-[#EAEAEA] pt-4 text-xs sm:grid-cols-3">
          <div>
            <dt className="text-[#787774]">Brand ID</dt>
            <dd className="mt-0.5 font-mono font-medium text-[#111111]">{brandConfig.id}</dd>
          </div>
          <div>
            <dt className="text-[#787774]">Public Base Path</dt>
            <dd className="mt-0.5 font-mono font-medium text-[#111111]">
              {brandConfig.publicBasePath}
            </dd>
          </div>
          <div>
            <dt className="text-[#787774]">Currency / Locale / Timezone</dt>
            <dd className="mt-0.5 font-medium text-[#111111]">
              {brandConfig.currency} · {brandConfig.locale} · {brandConfig.timezone}
            </dd>
          </div>
        </dl>
      </div>

      {/* Enabled Feature Flags */}
      <div className="rounded-lg border border-[#EAEAEA] bg-white p-5">
        <h2 className="text-sm font-semibold text-[#111111]">Enabled Modules</h2>
        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(brandConfig.enabledFeatures).map(([key, enabled]) => (
            <div
              key={key}
              className="flex items-center justify-between rounded-md border border-[#EAEAEA] px-3 py-2 text-xs"
            >
              <span className="capitalize text-[#2F3437]">
                {key.replace(/([A-Z])/g, " $1")}
              </span>
              <span
                className={`rounded px-2 py-0.5 text-[10px] font-semibold uppercase ${
                  enabled
                    ? "bg-[#E8F5E9] text-[#1B5E20]"
                    : "bg-[#F7F6F3] text-[#787774]"
                }`}
              >
                {enabled ? "On" : "Off"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
