"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import type { CentralCategory, CentralDish } from "@/lib/dataService";
import type { MenuDishRecord } from "@/lib/menuHelpers";
import DesktopMenuBook from "@/components/sections/DesktopMenuBook";
import MobileMenuBook from "@/components/sections/MobileMenuBook";
import MenuItemModal from "@/components/menu/MenuItemModal";

interface MenuBookSectionProps {
  dishes?: CentralDish[];
  categories?: CentralCategory[];
}

export default function MenuBookSection({
  dishes = [],
  categories = [],
}: MenuBookSectionProps = {}) {
  const [selectedPopup, setSelectedPopup] = useState<{
    item: MenuDishRecord;
    categoryName: string;
    pageNumber: number;
  } | null>(null);

  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const handleSelectItem = (
    item: MenuDishRecord,
    categoryName: string,
    pageNumber: number
  ) => {
    setSelectedPopup({ item, categoryName, pageNumber });
  };

  return (
    <>
      {!mounted ? (
        <section
          id="menu-book-section"
          suppressHydrationWarning
          className="relative w-full h-screen bg-[#000000] text-[#F8F5EE] select-none"
        />
      ) : isMobile ? (
        <MobileMenuBook
          dishes={dishes}
          categories={categories}
          onSelectItem={handleSelectItem}
        />
      ) : (
        <DesktopMenuBook
          dishes={dishes}
          categories={categories}
          onSelectItem={handleSelectItem}
        />
      )}

      <MenuItemModal
        item={selectedPopup?.item ?? null}
        categoryName={selectedPopup?.categoryName ?? ""}
        bookPage={selectedPopup?.pageNumber}
        onClose={() => setSelectedPopup(null)}
      />
    </>
  );
}
