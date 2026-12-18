import {
  getAllAssets,
  getAsset,
  getAssetsByCategory,
  searchAssets,
} from "@/data/assets";
import { CATEGORIES, MENU_ITEMS } from "@/data/menu";
import { INITIAL_POSTS } from "@/lib/blog/posts";
import type {
  AssetRepository,
  BlogRepository,
  CategoryRepository,
  MenuRepository,
} from "../interfaces";

export const staticAssetRepository: AssetRepository = {
  getAll: () => getAllAssets(),
  getById: (id) => getAsset(id),
  getByCategory: (category) => getAssetsByCategory(category),
  search: (query) => searchAssets(query),
};

export const staticMenuRepository: MenuRepository = {
  async getAll() {
    return MENU_ITEMS;
  },
  async getVisible() {
    return MENU_ITEMS.filter((d) => d.available !== false);
  },
  async getBySlug(slug) {
    return MENU_ITEMS.find((d) => d.slug === slug);
  },
  async getByCategory(categorySlug) {
    return MENU_ITEMS.filter((d) => d.category === categorySlug);
  },
};

export const staticCategoryRepository: CategoryRepository = {
  async getAll() {
    return CATEGORIES;
  },
  async getBySlug(slug) {
    return CATEGORIES.find((c) => c.slug === slug);
  },
};

export const staticBlogRepository: BlogRepository = {
  async getAll() {
    return INITIAL_POSTS;
  },
  async getPublished() {
    return INITIAL_POSTS.filter((p) => p.status === "published");
  },
  async getBySlug(slug) {
    return INITIAL_POSTS.find((p) => p.slug === slug);
  },
  async save(post) {
    return post;
  },
  async remove() {},
};
