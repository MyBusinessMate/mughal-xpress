export interface MenuCategoryRecord {
  id: string;
  name: string;
  slug: string;
  display_order: number;
  is_visible: number;
}

export interface MenuDishRecord {
  id: string;
  name: string;
  slug: string;
  category_id: string;
  description: string;
  desc_line1?: string;
  desc_line2?: string;
  price: string;
  image?: string;
  cutout_image?: string;
  display_order: number;
  is_featured: number;
  is_visible: number;
}

export function slugifyMenuName(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function formatMenuPrice(price?: string | null): string {
  const trimmed = (price ?? "").trim();
  if (!trimmed) return "Price not listed";
  return trimmed;
}

export function hasSpecifiedPrice(price?: string | null): boolean {
  return Boolean((price ?? "").trim());
}

export function matchesCategory(
  dishCategory: string,
  category: Pick<MenuCategoryRecord, "id" | "name" | "slug">
): boolean {
  const normalized = (dishCategory || "").trim().toLowerCase();
  return (
    normalized === category.id.trim().toLowerCase() ||
    normalized === category.name.trim().toLowerCase() ||
    normalized === category.slug.trim().toLowerCase()
  );
}

export function resolveCategoryName(
  dishCategory: string,
  categories: Pick<MenuCategoryRecord, "id" | "name" | "slug">[]
): string {
  const match = categories.find((cat) => matchesCategory(dishCategory, cat));
  return match ? match.name : dishCategory;
}

export interface CategoryGroup {
  category: MenuCategoryRecord;
  items: MenuDishRecord[];
}

export function groupDishesByCategory(
  categories: MenuCategoryRecord[],
  dishes: MenuDishRecord[]
): CategoryGroup[] {
  const visibleCats = [...categories]
    .filter(
      (c) =>
        c.is_visible !== 0 &&
        c.id.toLowerCase() !== "all" &&
        c.slug.toLowerCase() !== "all" &&
        c.name.toLowerCase() !== "all dishes"
    )
    .sort((a, b) => a.display_order - b.display_order);

  const visibleDishes = [...dishes]
    .filter((d) => d.is_visible !== 0)
    .sort((a, b) => a.display_order - b.display_order);

  const groups: CategoryGroup[] = [];
  const matchedIds = new Set<string>();

  for (const category of visibleCats) {
    const items = visibleDishes.filter((d) => {
      if (matchesCategory(d.category_id, category)) {
        matchedIds.add(d.id);
        return true;
      }
      return false;
    });
    if (items.length > 0) {
      groups.push({ category, items });
    }
  }

  // Fallback for any dishes mapped to a category string added dynamically without category row
  const uncategorized = visibleDishes.filter((d) => !matchedIds.has(d.id));
  if (uncategorized.length > 0) {
    const byRaw = new Map<string, MenuDishRecord[]>();
    for (const d of uncategorized) {
      const key = d.category_id || "Menu";
      const list = byRaw.get(key) || [];
      list.push(d);
      byRaw.set(key, list);
    }
    let idx = visibleCats.length + 1;
    for (const [name, items] of byRaw.entries()) {
      groups.push({
        category: {
          id: slugifyMenuName(name),
          name,
          slug: slugifyMenuName(name),
          display_order: idx++,
          is_visible: 1,
        },
        items,
      });
    }
  }

  return groups;
}

export interface MenuBookPage {
  pageNumber: number;
  categoryId: string;
  categoryName: string;
  partIndex: number;
  totalParts: number;
  items: MenuDishRecord[];
}

export const ITEMS_PER_BOOK_PAGE = 5;

/**
 * Splits visible categories cleanly into physical book pages:
 * STRICT RULE: ONE PAGE = ONE CATEGORY (~5 items per page).
 * Long categories continue onto the next physical page.
 */
export function buildMenuBookPages(
  categories: MenuCategoryRecord[],
  dishes: MenuDishRecord[]
): MenuBookPage[] {
  const groups = groupDishesByCategory(categories, dishes);
  const pages: MenuBookPage[] = [];
  let pageNum = 1;

  for (const group of groups) {
    const chunks: MenuDishRecord[][] = [];
    for (let i = 0; i < group.items.length; i += ITEMS_PER_BOOK_PAGE) {
      chunks.push(group.items.slice(i, i + ITEMS_PER_BOOK_PAGE));
    }
    const totalParts = chunks.length;
    chunks.forEach((items, idx) => {
      pages.push({
        pageNumber: pageNum++,
        categoryId: group.category.id,
        categoryName: group.category.name,
        partIndex: idx,
        totalParts,
        items,
      });
    });
  }

  return pages;
}
