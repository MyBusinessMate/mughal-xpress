"use client";

import { useEffect } from "react";
import { X, ExternalLink } from "lucide-react";
import { formatMenuPrice, type MenuDishRecord } from "@/lib/menuHelpers";
import { SITE_CONFIG } from "@/data/site-config";

interface MenuItemModalProps {
  item: MenuDishRecord | null;
  categoryName: string;
  bookPage?: number;
  onClose: () => void;
}

export default function MenuItemModal({
  item,
  categoryName,
  bookPage,
  onClose,
}: MenuItemModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (item) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [item, onClose]);

  if (!item) return null;

  const price = formatMenuPrice(item.price);

  const partners = [
    { name: "Zomato", color: "bg-[#E23744] text-white", url: SITE_CONFIG.ordering.zomatoUrl },
    { name: "Swiggy", color: "bg-[#FC8019] text-white", url: SITE_CONFIG.ordering.swiggyUrl },
    { name: "Magicpin", color: "bg-[#6C2BD9] text-white", url: SITE_CONFIG.ordering.otherDeliveryUrl },
    { name: "Toing", color: "bg-[#000000] text-[#F6EFE3]", url: SITE_CONFIG.ordering.otherDeliveryUrl },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.name}
      className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/75 backdrop-blur-xs"
      />

      <div className="relative z-10 w-full max-w-md overflow-hidden rounded-t-[24px] border border-[#D4AF37] bg-[#F6EFE3] p-6 text-[#000000] shadow-2xl pb-safe sm:rounded-[24px]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dish modal"
          className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#000000] text-[#F6EFE3] transition hover:bg-[#F30805]"
        >
          <X className="h-4 w-4" />
        </button>

        {item.image && (
          <div className="mb-4 aspect-[16/10] w-full overflow-hidden rounded-[16px] border border-[#D4AF37] bg-[#EDE0CB]">
            <img
              src={item.image}
              alt={item.name}
              className="h-full w-full object-cover"
            />
          </div>
        )}

        <div className="pr-10">
          <span className="font-display text-[11px] font-extrabold tracking-widest text-[#F30805] uppercase">
            {categoryName} {bookPage ? `• Page ${bookPage}` : ""}
          </span>
          <h3 className="mt-1 font-display text-2xl font-extrabold text-[#000000]">
            {item.name}
          </h3>
          {price && (
            <p className="mt-1 font-display text-lg font-extrabold text-[#F30805]">
              {price}
            </p>
          )}
        </div>

        <div className="mt-5 border-t border-[#D4AF37] pt-4">
          <p className="font-display text-xs font-extrabold tracking-wider text-[#765D5D] uppercase">
            Order Now On
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            {partners.map((p) =>
              p.url ? (
                <a
                  key={p.name}
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center justify-center gap-1.5 rounded-[12px] px-4 py-2.5 font-display text-xs font-extrabold uppercase shadow-xs transition hover:opacity-90 ${p.color}`}
                >
                  {p.name} <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <span
                  key={p.name}
                  className={`inline-flex items-center justify-center rounded-[12px] px-4 py-2.5 font-display text-xs font-extrabold uppercase opacity-85 ${p.color}`}
                >
                  {p.name}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
