"use client";

import { motion } from "framer-motion";

export function MughalLoader() {
  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F2E7D5] text-[#32151D]"
      role="status"
      aria-label="Preparing something delicious"
    >
      <div className="relative flex flex-col items-center">
        {/* Animated Steam */}
        <div className="mb-2 flex gap-2">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="h-5 w-1.5 rounded-full bg-[#641B2B]/50"
              animate={{ y: [-2, -12, -2], opacity: [0.3, 0.85, 0.3] }}
              transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.25 }}
            />
          ))}
        </div>
        {/* Steaming Handi SVG */}
        <svg
          width="64"
          height="52"
          viewBox="0 0 64 52"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M14 16H50C52 16 54 18 53 21C51 35 43 44 32 44C21 44 13 35 11 21C10 18 12 16 14 16Z"
            fill="#641B2B"
          />
          <rect x="10" y="12" width="44" height="5" rx="2.5" fill="#3D101C" />
          <path d="M26 44H38L40 48H24L26 44Z" fill="#3D101C" />
        </svg>
      </div>
      <p className="mt-5 font-display text-xs font-extrabold tracking-[0.22em] text-[#641B2B] uppercase">
        PREPARING SOMETHING DELICIOUS...
      </p>
    </div>
  );
}

export function DevilsDenLoader() {
  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0D0B0D] text-white"
      role="status"
      aria-label="Brewing bad decisions"
    >
      <div className="relative flex flex-col items-center">
        <div className="mb-2 flex gap-2">
          {[0, 1].map((i) => (
            <motion.span
              key={i}
              className="h-5 w-1.5 rounded-full bg-[#E52B38]"
              animate={{ y: [-2, -12, -2], opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.3, repeat: Infinity, delay: i * 0.3 }}
            />
          ))}
        </div>
        <svg
          width="56"
          height="56"
          viewBox="0 0 56 56"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path d="M14 18H40L37 44H17L14 18Z" fill="#191316" stroke="#E52B38" strokeWidth="2.5" />
          <path d="M40 22H45C47 22 48 24 48 26C48 29 46 31 44 31H39" stroke="#E52B38" strokeWidth="2.5" />
          <path d="M18 12L21 17M36 12L33 17" stroke="#FF4545" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>
      <p className="mt-5 font-display text-xs font-extrabold tracking-[0.22em] text-[#E52B38] uppercase">
        BREWING BAD DECISIONS...
      </p>
    </div>
  );
}

export function ProductCardSkeleton({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={`overflow-hidden rounded-[16px] border p-3 ${
        dark ? "border-[#39262B] bg-[#191316]" : "border-[#DCC9B8] bg-[#FFF9F0]"
      }`}
    >
      <div
        className={`aspect-[4/3] w-full animate-pulse rounded-[12px] ${
          dark ? "bg-[#300B15]" : "bg-[#DCC9B8]/60"
        }`}
      />
      <div className="mt-3 space-y-2">
        <div
          className={`h-4 w-3/4 animate-pulse rounded ${
            dark ? "bg-[#39262B]" : "bg-[#DCC9B8]/60"
          }`}
        />
        <div
          className={`h-3 w-1/3 animate-pulse rounded ${
            dark ? "bg-[#39262B]" : "bg-[#DCC9B8]/60"
          }`}
        />
      </div>
    </div>
  );
}
