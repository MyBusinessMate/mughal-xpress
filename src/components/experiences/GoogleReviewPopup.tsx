"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Star } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";

const REVIEW_KEY = "mx_google_review_dismissed_at";

export function GoogleReviewPopup() {
  const [open, setOpen] = useState(false);
  const reviewUrl = SITE_CONFIG.location.googleReviewUrl;

  useEffect(() => {
    if (!reviewUrl) return;
    try {
      const last = localStorage.getItem(REVIEW_KEY);
      if (last && Date.now() - Number(last) < 30 * 24 * 60 * 60 * 1000) return;
    } catch {
      return;
    }

    const timer = setTimeout(() => setOpen(true), 45000);
    return () => clearTimeout(timer);
  }, [reviewUrl]);

  if (!reviewUrl) return null;

  const dismiss = () => {
    setOpen(false);
    try {
      localStorage.setItem(REVIEW_KEY, String(Date.now()));
    } catch {
      // Ignore
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Google Review Invitation"
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
        >
          <div onClick={dismiss} className="fixed inset-0 bg-[#000000]/55 backdrop-blur-xs" />
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 30, opacity: 0 }}
            className="relative z-10 w-full max-w-sm rounded-t-[24px] border border-[#D4AF37] bg-[#F6EFE3] p-6 text-center text-[#000000] shadow-2xl pb-safe sm:rounded-[24px]"
          >
            <button
              type="button"
              onClick={dismiss}
              aria-label="Close"
              className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#EDE0CB] text-[#000000]"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="mx-auto flex justify-center gap-1 text-[#F30805]">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-5 w-5 fill-[#F30805]" />
              ))}
            </div>
            <h3 className="mt-3 font-display text-xl font-extrabold text-[#F30805]">
              ENJOYING YOUR TIME WITH US?
            </h3>
            <p className="mt-1.5 text-xs text-[#765D5D]">
              We&apos;d love to hear what you think. Your feedback helps us grow and serve better.
            </p>
            <div className="mt-5 flex flex-col gap-2">
              <a
                href={reviewUrl}
                target="_blank"
                rel="noreferrer"
                onClick={dismiss}
                className="rounded-full bg-[#F30805] py-3 font-display text-xs font-extrabold text-[#F6EFE3] uppercase"
              >
                SHARE YOUR EXPERIENCE
              </a>
              <button
                type="button"
                onClick={dismiss}
                className="py-1.5 text-xs font-bold text-[#765D5D] hover:text-[#000000]"
              >
                MAYBE LATER
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
