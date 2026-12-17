"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { X, ArrowRight } from "lucide-react";
import { usePopups } from "./PopupManager";
import { SITE_CONFIG } from "@/data/site-config";
import { DISH_IMAGES } from "@/data/assets";

export function WelcomePopup() {
  const { activePopup, closePopup, markDeliveryInteracted } = usePopups();
  const isOpen = activePopup === "welcome";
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
      aria-labelledby="welcome-popup-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closePopup();
      }}
    >
      <div className="relative w-full max-w-md overflow-hidden rounded-[28px] border border-[#DCC9B8] bg-[#FFF9F0] text-[#32151D] shadow-[0_28px_70px_rgba(50,21,29,0.28)]">
        {/* Close Button */}
        <button
          ref={closeBtnRef}
          type="button"
          onClick={closePopup}
          aria-label="Close welcome popup"
          className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#DCC9B8] bg-[#FFF9F0]/90 text-[#641B2B] transition hover:bg-[#F2E7D5]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Top Food Image + Burgundy Wave Band */}
        <div className="relative pt-7 pb-4">
          {/* Flowing Burgundy Wave Behind Dish */}
          <svg
            aria-hidden="true"
            viewBox="0 0 400 110"
            preserveAspectRatio="none"
            className="pointer-events-none absolute right-0 bottom-0 left-0 h-28 w-full text-[#641B2B]"
            fill="currentColor"
          >
            <path d="M0,15 C120,65 280,65 400,15 L400,110 C280,65 120,65 0,110 Z" />
          </svg>

          <div className="relative z-10 mx-auto h-44 w-44 overflow-hidden rounded-full border-4 border-[#FFF9F0] shadow-xl sm:h-48 sm:w-48">
            <img
              src={DISH_IMAGES.chicken65Biryani}
              alt="Chicken 65 Biryani at Mughal Xpress"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Content */}
        <div className="px-6 pt-2 pb-8 text-center sm:px-8">
          <h2
            id="welcome-popup-title"
            className="font-display text-2xl font-extrabold leading-tight tracking-tight text-[#641B2B] sm:text-3xl"
          >
            Welcome to the
            <br />
            House of Cravings.
          </h2>

          {/* Flanking Diamond Divider */}
          <div className="mt-3 flex items-center justify-center gap-2.5 text-[#C59B57]">
            <span className="h-[1px] w-10 bg-[#DCC9B8]" />
            <span className="text-xs">✦</span>
            <span className="h-[1px] w-10 bg-[#DCC9B8]" />
          </div>

          <p className="mt-2.5 text-sm text-[#765D5D]">
            Your next favourite meal is waiting.
          </p>

          {/* Delivery Partner CTAs */}
          {(hasSwiggy || hasZomato) && (
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              {hasSwiggy && (
                <a
                  href={swiggyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={markDeliveryInteracted}
                  className="inline-flex items-center gap-2 rounded-full bg-[#FC8019] px-5 py-2.5 text-xs font-bold text-white transition hover:opacity-90"
                >
                  Order on Swiggy
                </a>
              )}
              {hasZomato && (
                <a
                  href={zomatoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={markDeliveryInteracted}
                  className="inline-flex items-center gap-2 rounded-full bg-[#E23744] px-5 py-2.5 text-xs font-bold text-white transition hover:opacity-90"
                >
                  Order on Zomato
                </a>
              )}
            </div>
          )}

          <div className="mt-5">
            <Link
              href="/menu"
              onClick={closePopup}
              className="inline-flex items-center gap-1.5 border-b border-[#641B2B] pb-0.5 font-display text-xs font-extrabold tracking-wider text-[#641B2B] uppercase transition hover:text-[#8E3347]"
            >
              EXPLORE THE MENU <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
