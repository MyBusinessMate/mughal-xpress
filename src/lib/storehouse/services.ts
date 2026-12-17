import { MENU_ITEMS } from "@/data/menu";
import { SITE_CONFIG } from "@/data/site-config";
import { DISH_IMAGES, SECTION_IMAGES } from "@/data/assets";
import type {
  ActivityEntry,
  BlogPost,
  BusinessInformation,
  DealOfDayBanner,
  DeliveryPartnerConfig,
  MediaLibraryItem,
  StorehouseDish,
} from "./types";

export const INITIAL_DELIVERY_PARTNERS: DeliveryPartnerConfig[] = [
  {
    id: "swiggy",
    displayName: "Swiggy",
    websiteUrl: "https://www.swiggy.com",
    defaultLink: SITE_CONFIG.ordering.swiggyUrl,
    enabled: true,
  },
  {
    id: "zomato",
    displayName: "Zomato",
    websiteUrl: "https://www.zomato.com",
    defaultLink: SITE_CONFIG.ordering.zomatoUrl,
    enabled: true,
  },
  {
    id: "toing",
    displayName: "Toing",
    websiteUrl: "",
    defaultLink: "",
    enabled: true,
  },
  {
    id: "magicpin",
    displayName: "Magicpin",
    websiteUrl: "https://magicpin.in",
    defaultLink: "",
    enabled: true,
  },
];

export const INITIAL_BUSINESS_INFO: BusinessInformation = {
  businessName: SITE_CONFIG.brandName,
  shortDescription: "Good Food. Great Mood.",
  fullDescription:
    "Mughal Xpress brings together slow-cooked handi biryanis, char-grilled starters, and bold Indian flavours.",
  logoUrl: "/images/hero/tv-Chicken-65-Biryani.webp",
  websiteUrl: "https://mughalxpress.com",
  primaryPhone: SITE_CONFIG.location.phone,
  secondaryPhone: "",
  email: "",
  whatsappNumber: "",
  addressLine1: SITE_CONFIG.location.address,
  addressLine2: "",
  area: "",
  city: "",
  state: "",
  postalCode: "",
  country: "India",
  latitude: "",
  longitude: "",
  googleMapsUrl: SITE_CONFIG.location.mapsUrl,
  openingHours: SITE_CONFIG.location.hours,
  closingHours: "",
  weeklySchedule: "",
  temporaryClosure: false,
  instagramUrl: SITE_CONFIG.location.instagramUrl,
  facebookUrl: "",
  youtubeUrl: "",
};

export function createInitialDishes(): StorehouseDish[] {
  const now = new Date().toISOString();
  return MENU_ITEMS.map((item, idx) => ({
    id: item.id,
    name: item.name,
    slug: item.slug,
    shortDescription: item.tagline ?? `${item.categoryLabel} dish from Mughal Xpress.`,
    description: item.tagline ?? `${item.name} prepared fresh at Mughal Xpress.`,
    categoryId: item.category,
    categoryLabel: item.categoryLabel,
    isVeg: item.isVeg,
    originalPrice: item.price,
    sellingPrice: item.price,
    spiceLevel: "Medium",
    ingredients: "",
    preparationDetails: "",
    flavourProfile: "",
    dietaryInformation: item.isVeg ? "Vegetarian" : "Non-Vegetarian",
    deliveryPartners: [
      { partnerId: "swiggy", name: "Swiggy", url: SITE_CONFIG.ordering.swiggyUrl, enabled: true },
      { partnerId: "zomato", name: "Zomato", url: SITE_CONFIG.ordering.zomatoUrl, enabled: true },
      { partnerId: "toing", name: "Toing", url: "", enabled: false },
      { partnerId: "magicpin", name: "Magicpin", url: "", enabled: false },
    ],
    media: [
      {
        id: `${item.id}-m1`,
        url: item.image,
        type: "image",
        name: item.name,
        isPrimary: true,
      },
    ],
    ratingDistribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
    showRatings: false,
    isPublished: item.available,
    isFeatured: Boolean(item.featured),
    showInMenuBook: item.available,
    menuBookOrder: idx + 1,
    availabilityStatus: item.available ? "Available" : "Unavailable",
    createdAt: now,
    updatedAt: now,
  }));
}

export const INITIAL_DEAL_BANNERS: DealOfDayBanner[] = [
  {
    id: "deal-1",
    title: "Chicken 65 Biryani Spotlight",
    shortDescription: "Today's craving deserves the spotlight.",
    desktopImage: SECTION_IMAGES.foodPlatter,
    mobileImage: DISH_IMAGES.chicken65Biryani,
    destinationUrl: "/menu/biryani/chicken-65-biryani",
    altText: "Chicken 65 Biryani Deal of the Day",
    active: SITE_CONFIG.dealOfTheDay.active,
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    isDraft: false,
  },
];

export const INITIAL_BLOGS: BlogPost[] = [
  {
    id: "blog-1",
    title: "Inside the Handi: How Dum Biryani Gets Its Aroma",
    slug: "inside-the-handi-dum-biryani",
    shortDescription:
      "A closer look at slow-cooked basmati rice, whole spices, and sealed handi preparation.",
    coverImage: SECTION_IMAGES.behindTheHandi,
    author: "Mughal Xpress Kitchen",
    category: "Kitchen Stories",
    content:
      "Every handi of biryani begins with aged basmati rice, whole spices, and patience. Sealed and slow-cooked, the flavours layer together before the handi is opened at the table.",
    seoTitle: "Inside the Handi: How Dum Biryani Gets Its Aroma | Mughal Xpress",
    metaDescription:
      "A closer look at slow-cooked basmati rice, whole spices, and sealed handi preparation at Mughal Xpress.",
    status: "published",
    publishedAt: "2026-12-01",
  },
];

export function createInitialMediaLibrary(): MediaLibraryItem[] {
  const entries = [
    ...Object.entries(DISH_IMAGES).map(([key, url], idx) => ({
      id: `media-dish-${idx}`,
      filename: url.split("/").pop() || key,
      url,
      type: "image" as const,
      createdAt: "2026-12-01",
    })),
    ...Object.entries(SECTION_IMAGES).map(([key, url], idx) => ({
      id: `media-sec-${idx}`,
      filename: url.split("/").pop() || key,
      url,
      type: "image" as const,
      createdAt: "2026-12-01",
    })),
  ];
  return entries;
}

export const INITIAL_ACTIVITY: ActivityEntry[] = [
  {
    id: "act-1",
    action: "Prototype initialized",
    item: "Storehouse Control Centre",
    type: "business",
    timestamp: "Just now",
  },
];

// Repository interfaces for future Firebase integration
export interface DishService {
  getAll(): Promise<StorehouseDish[]>;
  save(dish: StorehouseDish): Promise<StorehouseDish>;
  remove(id: string): Promise<void>;
}

export interface BusinessInfoService {
  get(): Promise<BusinessInformation>;
  update(info: BusinessInformation): Promise<BusinessInformation>;
}
