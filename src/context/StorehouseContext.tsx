"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import type {
  ActivityEntry,
  BlogPost,
  BusinessInformation,
  DealOfDayBanner,
  DeliveryPartnerConfig,
  MediaLibraryItem,
  StorehouseDish,
  TemporaryThemeColors,
} from "@/lib/storehouse/types";
import {
  INITIAL_ACTIVITY,
  INITIAL_BLOGS,
  INITIAL_BUSINESS_INFO,
  INITIAL_DEAL_BANNERS,
  INITIAL_DELIVERY_PARTNERS,
  createInitialDishes,
  createInitialMediaLibrary,
} from "@/lib/storehouse/services";
import { isFirebaseConfigured } from "@/lib/firebase/client";
import {
  listBrandDocs,
  upsertBrandDoc,
  deleteBrandDoc,
} from "@/lib/storehouse/repositories/brand.repository";

export const TEMP_THEME_STORAGE_KEY = "mughal-xpress-temporary-theme";

export interface ToastMessage {
  id: string;
  message: string;
  variant: "success" | "error" | "info";
}

interface StorehouseContextValue {
  dishes: StorehouseDish[];
  businessInfo: BusinessInformation;
  deliveryPartners: DeliveryPartnerConfig[];
  dealBanners: DealOfDayBanner[];
  blogs: BlogPost[];
  mediaLibrary: MediaLibraryItem[];
  activity: ActivityEntry[];
  temporaryTheme: TemporaryThemeColors | null;
  toasts: ToastMessage[];
  showToast: (message: string, variant?: ToastMessage["variant"]) => void;
  dismissToast: (id: string) => void;
  addDish: (dish: StorehouseDish) => void;
  updateDish: (dish: StorehouseDish) => void;
  toggleDishVisibility: (id: string) => void;
  toggleMenuBookVisibility: (id: string) => void;
  moveMenuBookDish: (id: string, direction: "up" | "down") => void;
  removeDish: (id: string) => void;
  updateBusinessInfo: (info: BusinessInformation) => void;
  updateDeliveryPartner: (partner: DeliveryPartnerConfig) => void;
  saveDealBanner: (banner: DealOfDayBanner) => void;
  removeDealBanner: (id: string) => void;
  saveBlog: (blog: BlogPost) => void;
  removeBlog: (id: string) => void;
  addMediaItem: (item: MediaLibraryItem) => void;
  removeMediaItem: (id: string) => void;
  applyTemporaryTheme: (colors: TemporaryThemeColors | null, persist?: boolean) => void;
  resetTemporaryTheme: () => void;
}

const StorehouseContext = createContext<StorehouseContextValue | null>(null);

function applyThemeVars(colors: TemporaryThemeColors | null) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  if (!colors) {
    root.removeAttribute("data-temp-theme");
    root.style.removeProperty("--theme-text");
    root.style.removeProperty("--theme-background");
    root.style.removeProperty("--theme-accent");
    return;
  }
  root.setAttribute("data-temp-theme", "true");
  root.style.setProperty("--theme-text", colors.text);
  root.style.setProperty("--theme-background", colors.background);
  root.style.setProperty("--theme-accent", colors.accent);
}

export function StorehouseProvider({ children }: { children: React.ReactNode }) {
  const [dishes, setDishes] = useState<StorehouseDish[]>(() => createInitialDishes());
  const [businessInfo, setBusinessInfo] = useState<BusinessInformation>(INITIAL_BUSINESS_INFO);
  const [deliveryPartners, setDeliveryPartners] = useState<DeliveryPartnerConfig[]>(
    INITIAL_DELIVERY_PARTNERS
  );
  const [dealBanners, setDealBanners] = useState<DealOfDayBanner[]>(INITIAL_DEAL_BANNERS);
  const [blogs, setBlogs] = useState<BlogPost[]>(INITIAL_BLOGS);
  const [mediaLibrary, setMediaLibrary] = useState<MediaLibraryItem[]>(() =>
    createInitialMediaLibrary()
  );
  const [activity, setActivity] = useState<ActivityEntry[]>(INITIAL_ACTIVITY);
  const [temporaryTheme, setTemporaryTheme] = useState<TemporaryThemeColors | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(TEMP_THEME_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as TemporaryThemeColors;
        if (parsed?.text && parsed?.background && parsed?.accent) {
          setTemporaryTheme(parsed);
          applyThemeVars(parsed);
        }
      }
    } catch {
      // Ignore invalid localStorage
    }
  }, []);

  const showToast = useCallback(
    (message: string, variant: ToastMessage["variant"] = "success") => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { id, message, variant }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3500);
    },
    []
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const logActivity = useCallback(
    (action: string, item: string, type: ActivityEntry["type"]) => {
      setActivity((prev) => [
        {
          id: `act-${Date.now()}`,
          action,
          item,
          type,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
        ...prev.slice(0, 49),
      ]);
    },
    []
  );

  useEffect(() => {
    if (!isFirebaseConfigured()) return;
    listBrandDocs<StorehouseDish>("mughal-xpress", "menuItems")
      .then((docs) => {
        if (docs.length > 0) setDishes(docs);
      })
      .catch(() => {});
    listBrandDocs<BusinessInformation>("mughal-xpress", "businessInfo")
      .then((docs) => {
        if (docs[0]) setBusinessInfo(docs[0]);
      })
      .catch(() => {});
    listBrandDocs<DeliveryPartnerConfig>("mughal-xpress", "deliveryPartners")
      .then((docs) => {
        if (docs.length > 0) setDeliveryPartners(docs);
      })
      .catch(() => {});
    listBrandDocs<DealOfDayBanner>("mughal-xpress", "deals")
      .then((docs) => {
        if (docs.length > 0) setDealBanners(docs);
      })
      .catch(() => {});
    listBrandDocs<BlogPost>("mughal-xpress", "blogs")
      .then((docs) => {
        if (docs.length > 0) setBlogs(docs);
      })
      .catch(() => {});
  }, []);

  const addDish = useCallback(
    (dish: StorehouseDish) => {
      setDishes((prev) => [dish, ...prev]);
      logActivity("Dish created", dish.name, "dish");
      if (isFirebaseConfigured()) {
        upsertBrandDoc("mughal-xpress", "menuItems", dish.id, dish)
          .then(() => showToast(`"${dish.name}" saved to Firestore.`))
          .catch((err) =>
            showToast(
              err instanceof Error ? err.message : "Failed to save dish to Firestore.",
              "error"
            )
          );
      } else {
        showToast(`"${dish.name}" added to prototype menu.`);
      }
    },
    [logActivity, showToast]
  );

  const updateDish = useCallback(
    (dish: StorehouseDish) => {
      setDishes((prev) => prev.map((d) => (d.id === dish.id ? dish : d)));
      logActivity("Dish updated", dish.name, "dish");
      if (isFirebaseConfigured()) {
        upsertBrandDoc("mughal-xpress", "menuItems", dish.id, dish)
          .then(() => showToast(`"${dish.name}" updated in Firestore.`))
          .catch((err) =>
            showToast(
              err instanceof Error ? err.message : "Failed to update dish in Firestore.",
              "error"
            )
          );
      } else {
        showToast(`"${dish.name}" updated.`);
      }
    },
    [logActivity, showToast]
  );

  const toggleDishVisibility = useCallback(
    (id: string) => {
      setDishes((prev) =>
        prev.map((d) => {
          if (d.id !== id) return d;
          const next = !d.isPublished;
          logActivity(next ? "Dish unhidden" : "Dish hidden", d.name, "dish");
          showToast(`"${d.name}" is now ${next ? "visible" : "hidden"} on website.`);
          return { ...d, isPublished: next, updatedAt: new Date().toISOString() };
        })
      );
    },
    [logActivity, showToast]
  );

  const toggleMenuBookVisibility = useCallback(
    (id: string) => {
      setDishes((prev) =>
        prev.map((d) => {
          if (d.id !== id) return d;
          const next = !d.showInMenuBook;
          logActivity(
            next ? "Added to Menu Book" : "Removed from Menu Book",
            d.name,
            "menu-book"
          );
          showToast(`"${d.name}" ${next ? "included in" : "excluded from"} Menu Book.`);
          return { ...d, showInMenuBook: next, updatedAt: new Date().toISOString() };
        })
      );
    },
    [logActivity, showToast]
  );

  const moveMenuBookDish = useCallback((id: string, direction: "up" | "down") => {
    setDishes((prev) => {
      const eligible = [...prev]
        .filter((d) => d.isPublished && d.showInMenuBook)
        .sort((a, b) => a.menuBookOrder - b.menuBookOrder);
      const idx = eligible.findIndex((d) => d.id === id);
      if (idx === -1) return prev;
      const swapIdx = direction === "up" ? idx - 1 : idx + 1;
      if (swapIdx < 0 || swapIdx >= eligible.length) return prev;
      const a = eligible[idx];
      const b = eligible[swapIdx];
      return prev.map((d) => {
        if (d.id === a.id) return { ...d, menuBookOrder: b.menuBookOrder };
        if (d.id === b.id) return { ...d, menuBookOrder: a.menuBookOrder };
        return d;
      });
    });
  }, []);

  const removeDish = useCallback(
    (id: string) => {
      setDishes((prev) => {
        const target = prev.find((d) => d.id === id);
        if (target) {
          logActivity("Dish removed", target.name, "dish");
          if (isFirebaseConfigured()) {
            deleteBrandDoc("mughal-xpress", "menuItems", id)
              .then(() => showToast(`"${target.name}" removed from Firestore.`, "info"))
              .catch((err) =>
                showToast(
                  err instanceof Error ? err.message : "Failed to remove dish from Firestore.",
                  "error"
                )
              );
          } else {
            showToast(`"${target.name}" removed from prototype.`, "info");
          }
        }
        return prev.filter((d) => d.id !== id);
      });
    },
    [logActivity, showToast]
  );

  const updateBusinessInfo = useCallback(
    (info: BusinessInformation) => {
      setBusinessInfo(info);
      logActivity("Business details updated", info.businessName, "business");
      if (isFirebaseConfigured()) {
        upsertBrandDoc("mughal-xpress", "businessInfo", "main", info)
          .then(() => showToast("Business information saved to Firestore."))
          .catch((err) =>
            showToast(err instanceof Error ? err.message : "Failed to save business info.", "error")
          );
      } else {
        showToast("Business information updated in prototype.");
      }
    },
    [logActivity, showToast]
  );

  const updateDeliveryPartner = useCallback(
    (partner: DeliveryPartnerConfig) => {
      setDeliveryPartners((prev) => prev.map((p) => (p.id === partner.id ? partner : p)));
      logActivity("Delivery partner updated", partner.displayName, "partner");
      if (isFirebaseConfigured()) {
        upsertBrandDoc("mughal-xpress", "deliveryPartners", partner.id, partner)
          .then(() => showToast(`${partner.displayName} saved to Firestore.`))
          .catch((err) =>
            showToast(err instanceof Error ? err.message : "Failed to save partner.", "error")
          );
      } else {
        showToast(`${partner.displayName} settings updated.`);
      }
    },
    [logActivity, showToast]
  );

  const saveDealBanner = useCallback(
    (banner: DealOfDayBanner) => {
      setDealBanners((prev) => {
        const exists = prev.some((b) => b.id === banner.id);
        return exists
          ? prev.map((b) => (b.id === banner.id ? banner : b))
          : [banner, ...prev];
      });
      logActivity("Deal of the Day updated", banner.title, "banner");
      if (isFirebaseConfigured()) {
        upsertBrandDoc("mughal-xpress", "deals", banner.id, banner)
          .then(() => showToast(`Banner "${banner.title}" saved to Firestore.`))
          .catch((err) =>
            showToast(err instanceof Error ? err.message : "Failed to save banner.", "error")
          );
      } else {
        showToast(`Banner "${banner.title}" saved.`);
      }
    },
    [logActivity, showToast]
  );

  const removeDealBanner = useCallback(
    (id: string) => {
      setDealBanners((prev) => prev.filter((b) => b.id !== id));
      logActivity("Deal banner removed", id, "banner");
      if (isFirebaseConfigured()) {
        deleteBrandDoc("mughal-xpress", "deals", id)
          .then(() => showToast("Banner removed from Firestore.", "info"))
          .catch((err) =>
            showToast(err instanceof Error ? err.message : "Failed to remove banner.", "error")
          );
      } else {
        showToast("Banner removed.", "info");
      }
    },
    [logActivity, showToast]
  );

  const saveBlog = useCallback(
    (blog: BlogPost) => {
      setBlogs((prev) => {
        const exists = prev.some((b) => b.id === blog.id);
        return exists ? prev.map((b) => (b.id === blog.id ? blog : b)) : [blog, ...prev];
      });
      logActivity(
        blog.status === "published" ? "Blog published" : "Blog draft saved",
        blog.title,
        "blog"
      );
      if (isFirebaseConfigured()) {
        upsertBrandDoc("mughal-xpress", "blogs", blog.id, blog)
          .then(() => showToast(`Blog "${blog.title}" saved to Firestore.`))
          .catch((err) =>
            showToast(err instanceof Error ? err.message : "Failed to save blog.", "error")
          );
      } else {
        showToast(`Blog "${blog.title}" saved.`);
      }
    },
    [logActivity, showToast]
  );

  const removeBlog = useCallback(
    (id: string) => {
      setBlogs((prev) => prev.filter((b) => b.id !== id));
      logActivity("Blog removed", id, "blog");
      if (isFirebaseConfigured()) {
        deleteBrandDoc("mughal-xpress", "blogs", id)
          .then(() => showToast("Blog removed from Firestore.", "info"))
          .catch((err) =>
            showToast(err instanceof Error ? err.message : "Failed to remove blog.", "error")
          );
      } else {
        showToast("Blog post removed.", "info");
      }
    },
    [logActivity, showToast]
  );

  const addMediaItem = useCallback(
    (item: MediaLibraryItem) => {
      setMediaLibrary((prev) => [item, ...prev]);
      logActivity("Media added", item.filename, "media");
      showToast(`"${item.filename}" added to media library.`);
    },
    [logActivity, showToast]
  );

  const removeMediaItem = useCallback(
    (id: string) => {
      setMediaLibrary((prev) => prev.filter((m) => m.id !== id));
      logActivity("Media removed", id, "media");
      showToast("Media item removed.", "info");
    },
    [logActivity, showToast]
  );

  const applyTemporaryTheme = useCallback(
    (colors: TemporaryThemeColors | null, persist = false) => {
      setTemporaryTheme(colors);
      applyThemeVars(colors);
      if (persist && colors) {
        try {
          localStorage.setItem(TEMP_THEME_STORAGE_KEY, JSON.stringify(colors));
          logActivity("Temporary theme saved", `${colors.background} / ${colors.accent}`, "theme");
          showToast("Temporary theme saved to browser storage.");
        } catch {
          showToast("Could not save theme to localStorage.", "error");
        }
      }
    },
    [logActivity, showToast]
  );

  const resetTemporaryTheme = useCallback(() => {
    setTemporaryTheme(null);
    applyThemeVars(null);
    try {
      localStorage.removeItem(TEMP_THEME_STORAGE_KEY);
    } catch {
      // ignore
    }
    logActivity("Temporary theme reset", "Original brand colours", "theme");
    showToast("Original brand colours restored.", "info");
  }, [logActivity, showToast]);

  return (
    <StorehouseContext.Provider
      value={{
        dishes,
        businessInfo,
        deliveryPartners,
        dealBanners,
        blogs,
        mediaLibrary,
        activity,
        temporaryTheme,
        toasts,
        showToast,
        dismissToast,
        addDish,
        updateDish,
        toggleDishVisibility,
        toggleMenuBookVisibility,
        moveMenuBookDish,
        removeDish,
        updateBusinessInfo,
        updateDeliveryPartner,
        saveDealBanner,
        removeDealBanner,
        saveBlog,
        removeBlog,
        addMediaItem,
        removeMediaItem,
        applyTemporaryTheme,
        resetTemporaryTheme,
      }}
    >
      {children}
      {/* Global Toast Container */}
      {toasts.length > 0 && (
        <div
          aria-live="polite"
          className="fixed right-4 bottom-4 z-[9999] flex flex-col gap-2 max-w-sm"
        >
          {toasts.map((t) => (
            <div
              key={t.id}
              className={`flex items-center justify-between gap-3 rounded-lg border px-4 py-3 text-sm font-medium shadow-sm ${
                t.variant === "error"
                  ? "border-[#9F2F2D]/20 bg-[#FDEBEC] text-[#9F2F2D]"
                  : t.variant === "info"
                  ? "border-[#EAEAEA] bg-[#FFFFFF] text-[#2F3437]"
                  : "border-[#346538]/20 bg-[#EDF3EC] text-[#346538]"
              }`}
            >
              <span>{t.message}</span>
              <button
                type="button"
                onClick={() => dismissToast(t.id)}
                className="text-xs opacity-70 hover:opacity-100"
                aria-label="Dismiss notification"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </StorehouseContext.Provider>
  );
}

export function useStorehouse() {
  const ctx = useContext(StorehouseContext);
  if (!ctx) {
    throw new Error("useStorehouse must be used within StorehouseProvider");
  }
  return ctx;
}
