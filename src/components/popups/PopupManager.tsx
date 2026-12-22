"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { usePathname } from "next/navigation";

export type ActivePopupType =
  | null
  | "delivery"
  | "welcome"
  | "featured_dish"
  | "arrange_grid";

interface PopupContextValue {
  activePopup: ActivePopupType;
  openDeliveryModal: () => void;
  closePopup: () => void;
  markDeliveryInteracted: () => void;
}

const PopupContext = createContext<PopupContextValue>({
  activePopup: null,
  openDeliveryModal: () => {},
  closePopup: () => {},
  markDeliveryInteracted: () => {},
});

const WELCOME_KEY = "mx_welcome_dismissed";
const DELIVERY_INTERACTED_KEY = "mx_delivery_interacted";
const FEATURED_KEY = "mx_featured_dish_dismissed";
const GRID_KEY = "mx_arrange_grid_dismissed";

export function PopupProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [activePopup, setActivePopup] = useState<ActivePopupType>(null);

  const isSuppressedRoute =
    pathname === "/" ||
    pathname?.startsWith("/devils-den") ||
    pathname?.startsWith("/wolfies-den") ||
    pathname?.startsWith("/storehouse") ||
    pathname?.startsWith("/color");
  const lastClosedRef = React.useRef<number>(0);

  const closePopup = useCallback(() => {
    lastClosedRef.current = Date.now();
    setActivePopup((current) => {
      try {
        if (current === "welcome") sessionStorage.setItem(WELCOME_KEY, "1");
        if (current === "featured_dish") sessionStorage.setItem(FEATURED_KEY, "1");
        if (current === "arrange_grid") sessionStorage.setItem(GRID_KEY, "1");
      } catch {
        // Ignore storage errors
      }
      return null;
    });
  }, []);

  const openDeliveryModal = useCallback(() => {
    setActivePopup("delivery");
  }, []);

  const markDeliveryInteracted = useCallback(() => {
    try {
      sessionStorage.setItem(DELIVERY_INTERACTED_KEY, "1");
    } catch {
      // Ignore storage errors
    }
  }, []);

  // Lock background scroll when a centered modal is open
  useEffect(() => {
    const isModal = activePopup === "delivery" || activePopup === "welcome" || activePopup === "arrange_grid";
    if (isModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [activePopup]);

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && activePopup) closePopup();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activePopup, closePopup]);

  // 1. Welcome Popup (Mughal Xpress homepage, 18s delay, once per session)
  useEffect(() => {
    if (pathname !== "/mughal-xpress" || isSuppressedRoute) return;
    try {
      if (sessionStorage.getItem(WELCOME_KEY) || sessionStorage.getItem(DELIVERY_INTERACTED_KEY)) {
        return;
      }
    } catch {
      return;
    }

    const timer = setTimeout(() => {
      setActivePopup((curr) => (curr === null ? "welcome" : curr));
    }, 18000);

    return () => clearTimeout(timer);
  }, [pathname, isSuppressedRoute]);

  // 2. Featured Dish Slide-in (55%+ scroll AND 25s+ on page, 20s cooldown)
  useEffect(() => {
    if (isSuppressedRoute) return;
    try {
      if (sessionStorage.getItem(FEATURED_KEY)) return;
    } catch {
      return;
    }

    const pageEnteredAt = Date.now();
    const onScroll = () => {
      if (Date.now() - pageEnteredAt < 25000) return;
      if (Date.now() - lastClosedRef.current < 20000) return;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const pct = window.scrollY / docHeight;
      if (pct >= 0.55) {
        setActivePopup((curr) => {
          if (curr !== null) return curr;
          try {
            if (sessionStorage.getItem(FEATURED_KEY)) return curr;
          } catch {
            return curr;
          }
          return "featured_dish";
        });
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isSuppressedRoute]);

  // 3. Arrange the Grid Promotion (Mughal Xpress homepage only, 45s engagement, 20s cooldown)
  useEffect(() => {
    if (pathname !== "/mughal-xpress" || isSuppressedRoute) return;
    try {
      if (sessionStorage.getItem(GRID_KEY)) return;
    } catch {
      return;
    }

    const timer = setTimeout(() => {
      if (Date.now() - lastClosedRef.current < 20000) return;
      setActivePopup((curr) => (curr === null ? "arrange_grid" : curr));
    }, 45000);

    return () => clearTimeout(timer);
  }, [pathname, isSuppressedRoute]);

  return (
    <PopupContext.Provider
      value={{ activePopup, openDeliveryModal, closePopup, markDeliveryInteracted }}
    >
      {children}
    </PopupContext.Provider>
  );
}

export function usePopups() {
  return useContext(PopupContext);
}
