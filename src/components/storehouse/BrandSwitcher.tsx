"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Check, ChevronDown } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import {
  BRAND_CONFIGS,
  STOREHOUSE_ACTIVE_BRAND_KEY,
  VALID_BRAND_IDS,
  isValidBrandId,
  type BrandId,
} from "@/lib/storehouse/brand-configs";

export function useActiveStorehouseBrand() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { hasBrandAccess } = useAuth();
  const [brand, setBrandState] = useState<BrandId>("mughal-xpress");

  const firstAllowedBrand: BrandId =
    VALID_BRAND_IDS.find((id) => hasBrandAccess(id)) ?? "mughal-xpress";

  useEffect(() => {
    const param = searchParams.get("brand");
    if (isValidBrandId(param) && hasBrandAccess(param)) {
      setBrandState(param);
      try {
        window.localStorage.setItem(STOREHOUSE_ACTIVE_BRAND_KEY, param);
      } catch {
        // Ignore storage errors
      }
      return;
    }

    try {
      const saved = window.localStorage.getItem(STOREHOUSE_ACTIVE_BRAND_KEY);
      if (isValidBrandId(saved) && hasBrandAccess(saved)) {
        setBrandState(saved);
        if (param) {
          const params = new URLSearchParams(searchParams.toString());
          params.set("brand", saved);
          router.replace(`${pathname}?${params.toString()}`);
        }
        return;
      }
    } catch {
      // Ignore storage errors
    }

    setBrandState(firstAllowedBrand);
    if (param) {
      const params = new URLSearchParams(searchParams.toString());
      params.set("brand", firstAllowedBrand);
      router.replace(`${pathname}?${params.toString()}`);
    }
  }, [pathname, router, searchParams, hasBrandAccess, firstAllowedBrand]);

  const setActiveBrand = (next: BrandId) => {
    if (!hasBrandAccess(next)) return;
    setBrandState(next);
    try {
      window.localStorage.setItem(STOREHOUSE_ACTIVE_BRAND_KEY, next);
    } catch {
      // Ignore storage errors
    }
    const params = new URLSearchParams(searchParams.toString());
    params.set("brand", next);
    router.replace(`${pathname}?${params.toString()}`);
  };

  return { activeBrand: brand, setActiveBrand, brandConfig: BRAND_CONFIGS[brand] };
}

export function BrandSwitcher({
  activeBrand,
  onSelect,
  collapsed = false,
}: {
  activeBrand: BrandId;
  onSelect: (brand: BrandId) => void;
  collapsed?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { hasBrandAccess } = useAuth();
  const allowedBrands = VALID_BRAND_IDS.filter((id) => hasBrandAccess(id));
  const current = BRAND_CONFIGS[activeBrand];

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Active brand: ${current.displayName}. Click to switch brand.`}
        className={`flex w-full items-center gap-2.5 rounded-lg border border-[#EAEAEA] bg-white px-2.5 py-2 text-left transition hover:border-[#D4AF37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B0000] ${
          collapsed ? "justify-center" : "justify-between"
        }`}
      >
        <span className="flex min-w-0 items-center gap-2.5">
          <img
            src={current.icon}
            alt={current.displayName}
            className="h-6 w-6 shrink-0 rounded-full object-cover"
          />
          {!collapsed && (
            <span className="min-w-0">
              <span className="block truncate text-xs font-semibold text-[#111111]">
                {current.displayName}
              </span>
              <span className="block text-[10px] text-[#787774]">Switch brand</span>
            </span>
          )}
        </span>
        {!collapsed && (
          <ChevronDown
            className={`h-3.5 w-3.5 shrink-0 text-[#787774] transition-transform ${
              open ? "rotate-180" : ""
            }`}
          />
        )}
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Select brand"
          className="absolute top-full left-0 z-50 mt-1.5 w-56 rounded-lg border border-[#EAEAEA] bg-white p-1.5 shadow-xl"
        >
          {allowedBrands.map((id) => {
            const cfg = BRAND_CONFIGS[id];
            const isSelected = id === activeBrand;
            return (
              <button
                key={id}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onSelect(id);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-md px-2.5 py-2 text-left text-xs transition ${
                  isSelected
                    ? "bg-[#F7F6F3] font-semibold text-[#111111]"
                    : "text-[#2F3437] hover:bg-[#F7F6F3]"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <img
                    src={cfg.icon}
                    alt={cfg.displayName}
                    className="h-5 w-5 rounded-full object-cover"
                  />
                  <span>{cfg.displayName}</span>
                </span>
                {isSelected && <Check className="h-3.5 w-3.5 text-[#8B0000]" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
