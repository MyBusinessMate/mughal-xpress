"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";

export function WhatsAppWidget() {
  const [showTip, setShowTip] = useState(false);
  const phone = SITE_CONFIG.location.phone?.replace(/[^0-9]/g, "");

  if (!phone) return null;

  const waUrl = `https://wa.me/${phone}`;

  return (
    <div
      className="fixed right-4 bottom-20 z-30 flex items-center gap-2 lg:right-6 lg:bottom-6"
      onMouseEnter={() => setShowTip(true)}
      onMouseLeave={() => setShowTip(false)}
    >
      {showTip && (
        <span className="rounded-full border border-[#DCC9B8] bg-[#FFF9F0] px-3.5 py-1.5 font-display text-xs font-bold text-[#32151D] shadow-md">
          Need help? Let&apos;s talk.
        </span>
      )}
      <a
        href={waUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </div>
  );
}
