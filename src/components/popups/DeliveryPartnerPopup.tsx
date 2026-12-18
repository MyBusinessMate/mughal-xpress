"use client";

import React, { useEffect, useRef } from "react";
import { X, ArrowRight } from "lucide-react";
import { usePopups } from "./PopupManager";
import { SITE_CONFIG } from "@/data/site-config";

export function DeliveryPartnerPopup() {
  const { activePopup, closePopup, markDeliveryInteracted } = usePopups();
  const isOpen = activePopup === "delivery";
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isOpen) {
      closeBtnRef.current?.focus();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const { swiggyUrl, zomatoUrl } = SITE_CONFIG.ordering;
  const hasSwiggy = Boolean(swiggyUrl);
  const hasZomato = Boolean(zomatoUrl);

  return (
    <div
      className="fixed inset-0 z-[9995] flex items-center justify-center bg-[#32151D]/55 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delivery-popup-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closePopup();
      }}
    >
      <div className="relative w-full max-w-2xl overflow-hidden rounded-[28px] border border-[#DCC9B8] bg-[#FFF9F0] text-[#32151D] shadow-[0_28px_70px_rgba(50,21,29,0.28)]">
        {/* Close Button */}
        <button
          ref={closeBtnRef}
          type="button"
          onClick={closePopup}
          aria-label="Close delivery partner selection"
          className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#DCC9B8] bg-[#FFF9F0]/90 text-[#641B2B] transition hover:bg-[#F2E7D5]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Bottom Burgundy Wave */}
        <svg
          aria-hidden="true"
          viewBox="0 0 600 70"
          preserveAspectRatio="none"
          className="pointer-events-none absolute right-0 bottom-0 left-0 h-12 w-full text-[#641B2B]"
          fill="currentColor"
        >
          <path d="M0,20 C160,65 360,0 600,25 L600,70 L0,70 Z" />
        </svg>

        <div className="relative z-10 grid items-center gap-6 px-6 pt-8 pb-12 sm:grid-cols-12 sm:px-10">
          {/* Left: Takeaway Bag */}
          <div className="flex items-center justify-center sm:col-span-5">
            <img
              src="/images/Mughal-Xpress-Takeaway-Bag.webp"
              alt="Mughal Xpress Takeaway Bag"
              className="h-44 w-44 object-contain drop-shadow-lg sm:h-56 sm:w-56"
            />
          </div>

          {/* Right: Title & Partner Buttons */}
          <div className="text-center sm:col-span-7">
            <div className="flex items-center justify-center gap-3 text-[#641B2B]">
              <span className="h-[1px] w-10 bg-[#641B2B]/35" />
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <path d="M3 18h18M5 18a7 7 0 0 1 14 0M12 7v2M9 4v2M15 4v2" />
              </svg>
              <span className="h-[1px] w-10 bg-[#641B2B]/35" />
            </div>

            <h2
              id="delivery-popup-title"
              className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight text-[#641B2B] sm:text-3xl"
            >
              How Would You Like to Order?
            </h2>

            <p className="mt-1.5 text-sm text-[#765D5D]">
              Choose your preferred delivery partner.
            </p>

            {hasSwiggy || hasZomato ? (
              <div className="mt-5 flex flex-col gap-3">
                {hasSwiggy && (
                  <a
                    href={swiggyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={markDeliveryInteracted}
                    className="inline-flex items-center justify-between rounded-full bg-[#FC8019] px-6 py-3.5 text-xs font-extrabold tracking-wide text-white transition hover:opacity-95"
                  >
                    <span>Order on Swiggy</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                )}
                {hasZomato && (
                  <a
                    href={zomatoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={markDeliveryInteracted}
                    className="inline-flex items-center justify-between rounded-full bg-[#E23744] px-6 py-3.5 text-xs font-extrabold tracking-wide text-white transition hover:opacity-95"
                  >
                    <span>Order on Zomato</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            ) : (
              <p className="mt-5 rounded-xl border border-[#DCC9B8] bg-[#F2E7D5]/60 px-4 py-3 text-xs text-[#765D5D]">
                Delivery partner links are not configured yet in site settings.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
