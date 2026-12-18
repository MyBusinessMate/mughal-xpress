import type { AssetCategory, AssetRecord } from "@/data/assets";
import type { CategoryInfo, DishItem } from "@/data/menu";
import type { BlogPostRecord } from "@/lib/blog/posts";
import type {
  BusinessInformation,
  DealOfDayBanner,
  DeliveryPartnerConfig,
  StorehouseDish,
} from "@/lib/storehouse/types";

export interface AssetRepository {
  getAll(): AssetRecord[];
  getById(id: string): AssetRecord | undefined;
  getByCategory(category: AssetCategory): AssetRecord[];
  search(query: string): AssetRecord[];
}

export interface MenuRepository {
  getAll(): Promise<DishItem[]>;
  getVisible(): Promise<DishItem[]>;
  getBySlug(slug: string): Promise<DishItem | undefined>;
  getByCategory(categorySlug: string): Promise<DishItem[]>;
}

export interface CategoryRepository {
  getAll(): Promise<CategoryInfo[]>;
  getBySlug(slug: string): Promise<CategoryInfo | undefined>;
}

export interface StorehouseDishRepository {
  getAll(): Promise<StorehouseDish[]>;
  save(dish: StorehouseDish): Promise<StorehouseDish>;
  remove(id: string): Promise<void>;
}

export interface BusinessRepository {
  get(): Promise<BusinessInformation>;
  update(info: BusinessInformation): Promise<BusinessInformation>;
}

export interface DeliveryRepository {
  getAll(): Promise<DeliveryPartnerConfig[]>;
  update(partner: DeliveryPartnerConfig): Promise<DeliveryPartnerConfig>;
}

export interface PromotionRepository {
  getAll(): Promise<DealOfDayBanner[]>;
  save(banner: DealOfDayBanner): Promise<DealOfDayBanner>;
  remove(id: string): Promise<void>;
}

export interface BlogRepository {
  getAll(): Promise<BlogPostRecord[]>;
  getPublished(): Promise<BlogPostRecord[]>;
  getBySlug(slug: string): Promise<BlogPostRecord | undefined>;
  save(post: BlogPostRecord): Promise<BlogPostRecord>;
  remove(id: string): Promise<void>;
}
