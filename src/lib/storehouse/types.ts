import type { CategorySlug } from "@/data/menu";

export type SpiceLevel = "Mild" | "Medium" | "Hot" | "Extra Hot";

export interface DishDeliveryPartnerLink {
  partnerId: "swiggy" | "zomato" | "toing" | "magicpin";
  name: string;
  url: string;
  enabled: boolean;
}

export interface DishMediaItem {
  id: string;
  url: string;
  type: "image" | "video";
  name: string;
  isPrimary: boolean;
}

export interface RatingDistribution {
  1: number;
  2: number;
  3: number;
  4: number;
  5: number;
}

export interface StorehouseDish {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  categoryId: CategorySlug;
  categoryLabel: string;
  isVeg: boolean;
  originalPrice: number;
  sellingPrice: number;
  spiceLevel: SpiceLevel;
  ingredients: string;
  preparationDetails: string;
  flavourProfile: string;
  dietaryInformation: string;
  deliveryPartners: DishDeliveryPartnerLink[];
  media: DishMediaItem[];
  ratingDistribution: RatingDistribution;
  showRatings: boolean;
  isPublished: boolean;
  isFeatured: boolean;
  showInMenuBook: boolean;
  menuBookOrder: number;
  availabilityStatus: "Available" | "Unavailable";
  createdAt: string;
  updatedAt: string;
}

export interface DeliveryPartnerConfig {
  id: "swiggy" | "zomato" | "toing" | "magicpin";
  displayName: string;
  websiteUrl: string;
  defaultLink: string;
  enabled: boolean;
}

export interface BusinessInformation {
  businessName: string;
  shortDescription: string;
  fullDescription: string;
  logoUrl: string;
  websiteUrl: string;
  primaryPhone: string;
  secondaryPhone: string;
  email: string;
  whatsappNumber: string;
  addressLine1: string;
  addressLine2: string;
  area: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  latitude: string;
  longitude: string;
  googleMapsUrl: string;
  openingHours: string;
  closingHours: string;
  weeklySchedule: string;
  temporaryClosure: boolean;
  instagramUrl: string;
  facebookUrl: string;
  youtubeUrl: string;
}

export interface DealOfDayBanner {
  id: string;
  title: string;
  shortDescription: string;
  desktopImage: string;
  mobileImage: string;
  destinationUrl: string;
  altText: string;
  active: boolean;
  startDate: string;
  endDate: string;
  isDraft: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  coverImage: string;
  author: string;
  category: string;
  content: string;
  seoTitle: string;
  metaDescription: string;
  status: "draft" | "published";
  publishedAt: string;
}

export interface MediaLibraryItem {
  id: string;
  filename: string;
  url: string;
  type: "image" | "video";
  dimensions?: string;
  createdAt: string;
}

export interface ActivityEntry {
  id: string;
  action: string;
  item: string;
  type: "dish" | "menu-book" | "banner" | "business" | "blog" | "theme" | "media" | "partner";
  timestamp: string;
}

export interface TemporaryThemeColors {
  text: string;
  background: string;
  accent: string;
}

// Derived helpers — never store derived values independently
export function getDiscountMetrics(originalPrice: number, sellingPrice: number) {
  if (
    !Number.isFinite(originalPrice) ||
    !Number.isFinite(sellingPrice) ||
    originalPrice <= 0 ||
    sellingPrice < 0 ||
    sellingPrice >= originalPrice
  ) {
    return { discountAmount: 0, discountPercentage: 0 };
  }
  const discountAmount = Number((originalPrice - sellingPrice).toFixed(2));
  const discountPercentage = Math.min(
    100,
    Number(((discountAmount / originalPrice) * 100).toFixed(2))
  );
  return { discountAmount, discountPercentage };
}

export function getRatingMetrics(dist: RatingDistribution) {
  const safeCount = (v: number) =>
    Number.isFinite(v) && v > 0 ? Math.floor(v) : 0;
  const c1 = safeCount(dist[1]);
  const c2 = safeCount(dist[2]);
  const c3 = safeCount(dist[3]);
  const c4 = safeCount(dist[4]);
  const c5 = safeCount(dist[5]);
  const totalRatings = c1 + c2 + c3 + c4 + c5;
  if (totalRatings === 0) {
    return { totalRatings: 0, averageRating: 0 };
  }
  const weighted = c1 * 1 + c2 * 2 + c3 * 3 + c4 * 4 + c5 * 5;
  const averageRating = Math.min(
    5,
    Math.max(1, Number((weighted / totalRatings).toFixed(2)))
  );
  return { totalRatings, averageRating };
}

export function slugifyText(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");
}
