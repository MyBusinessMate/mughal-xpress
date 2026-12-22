"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, UtensilsCrossed, Tag, Flame, Heart } from "lucide-react";

const NAV_ITEMS = [
  { label: "Mughal", href: "/mughal-xpress", icon: Home },
  { label: "Menu", href: "/menu", icon: UtensilsCrossed },
  { label: "Offers", href: "/offers", icon: Tag },
  { label: "WOLFI'S", href: "/", icon: Flame },
  { label: "Saved", href: "/saved", icon: Heart },
];

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-0 z-50 px-3 pb-2.5 lg:hidden"
      style={{ paddingBottom: "max(0.625rem, env(safe-area-inset-bottom))" }}
    >
      <nav
        aria-label="Mobile bottom navigation"
        className="pointer-events-auto mx-auto grid h-[62px] max-w-md grid-cols-5 items-center rounded-full border border-[#D4AF37] bg-[#FFF8EE]/95 px-2 shadow-[0_8px_24px_rgba(50,21,29,0.12)] backdrop-blur-md"
      >
        {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
          const isActive =
            href === "/"
              ? pathname === "/"
              : pathname === href || pathname.startsWith(`${href}/`);

          return (
            <Link
              key={href}
              href={href}
              aria-current={isActive ? "page" : undefined}
              className={`relative flex min-h-[44px] min-w-[44px] flex-col items-center justify-center gap-1 rounded-full px-1 transition-colors focus-visible:outline-2 focus-visible:outline-[#681B30] ${
                isActive
                  ? "text-[#681B30]"
                  : "text-[#765D5D] hover:text-[#000000] active:text-[#681B30]"
              }`}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute top-1 h-[2px] w-5 rounded-full bg-[#681B30]"
                />
              )}
              <Icon className="h-5 w-5 shrink-0" strokeWidth={isActive ? 2.2 : 1.75} />
              <span
                className={`truncate text-[10.5px] leading-none ${
                  isActive ? "font-bold" : "font-medium"
                }`}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
