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

  const isDevilsDen = pathname?.startsWith("/devils-den");

  const closePopup = useCallback(() => {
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

  // 1. Welcome Popup (Homepage, 9s delay, once per session, skipped if delivery interacted)
  useEffect(() => {
    if (pathname !== "/" || isDevilsDen) return;
    try {
      if (sessionStorage.getItem(WELCOME_KEY) || sessionStorage.getItem(DELIVERY_INTERACTED_KEY)) {
        return;
      }
    } catch {
      return;
    }

    const timer = setTimeout(() => {
      setActivePopup((curr) => (curr === null ? "welcome" : curr));
    }, 9000);

    return () => clearTimeout(timer);
  }, [pathname, isDevilsDen]);

  // 2. Featured Dish Slide-in (45% scroll on Mughal Xpress pages, never interrupts modals)
  useEffect(() => {
    if (isDevilsDen) return;
    try {
      if (sessionStorage.getItem(FEATURED_KEY)) return;
    } catch {
      return;
    }

    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const pct = window.scrollY / docHeight;
      if (pct >= 0.45) {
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
  }, [isDevilsDen]);

  // 3. Arrange the Grid Promotion (Homepage only, 25s engagement)
  useEffect(() => {
    if (pathname !== "/" || isDevilsDen) return;
    try {
      if (sessionStorage.getItem(GRID_KEY)) return;
    } catch {
      return;
    }

    const timer = setTimeout(() => {
      setActivePopup((curr) => (curr === null ? "arrange_grid" : curr));
    }, 25000);

    return () => clearTimeout(timer);
  }, [pathname, isDevilsDen]);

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
