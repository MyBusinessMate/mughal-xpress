export type BrandId = "mughal-xpress" | "wolfies-den";

export type ItemType = "dish" | "drink" | "food" | "other";

export interface BrandFeatureFlags {
  menuManagement: boolean;
  menuBook: boolean;
  dealOfTheDay: boolean;
  blogs: boolean;
  events: boolean;
  gallery: boolean;
  mediaLibrary: boolean;
  ratings: boolean;
  deliveryPartners: boolean;
  themeCustomization: boolean;
}

export interface BrandConfiguration {
  id: BrandId;
  name: string;
  displayName: string;
  logo: string;
  icon: string;
  websiteUrl: string;
  publicBasePath: string;
  description: string;
  primaryColour: string;
  secondaryColour: string;
  accentColour: string;
  currency: string;
  locale: string;
  timezone: string;
  themeStorageKey: string;
  enabledFeatures: BrandFeatureFlags;
}

export const STOREHOUSE_ACTIVE_BRAND_KEY = "storehouse-active-brand";

export const VALID_BRAND_IDS: BrandId[] = ["mughal-xpress", "wolfies-den"];

export function isValidBrandId(value: string | null | undefined): value is BrandId {
  return value === "mughal-xpress" || value === "wolfies-den";
}

export const BRAND_CONFIGS: Record<BrandId, BrandConfiguration> = {
  "mughal-xpress": {
    id: "mughal-xpress",
    name: "Mughal Xpress",
    displayName: "Mughal Xpress",
    logo: "/mughal-xpress-logo.jpeg",
    icon: "/mughal-xpress-logo.jpeg",
    websiteUrl: "https://mughalxpress.com",
    publicBasePath: "/mughal-xpress",
    description: "Authentic Hyderabadi dum biryanis, char-grilled starters, and rich Indian curries.",
    primaryColour: "#F30805",
    secondaryColour: "#000000",
    accentColour: "#D4AF37",
    currency: "INR",
    locale: "en-IN",
    timezone: "Asia/Kolkata",
    themeStorageKey: "mughal-xpress-temporary-theme",
    enabledFeatures: {
      menuManagement: true,
      menuBook: true,
      dealOfTheDay: true,
      blogs: true,
      events: false,
      gallery: false,
      mediaLibrary: true,
      ratings: true,
      deliveryPartners: true,
      themeCustomization: true,
    },
  },
  "wolfies-den": {
    id: "wolfies-den",
    name: "Wolfi's Den",
    displayName: "Wolfi's Den",
    logo: "/wolfi's-den-logo.png",
    icon: "/wolfi's-icon.png",
    websiteUrl: "https://mughalxpress.com",
    publicBasePath: "/",
    description: "Rooftop cafe, speciality coffee, live music, open mic nights & late-night culture.",
    primaryColour: "#8B0000",
    secondaryColour: "#000000",
    accentColour: "#FFFFFF",
    currency: "INR",
    locale: "en-IN",
    timezone: "Asia/Kolkata",
    themeStorageKey: "wolfies-den-temporary-theme",
    enabledFeatures: {
      menuManagement: true,
      menuBook: false,
      dealOfTheDay: true,
      blogs: true,
      events: true,
      gallery: true,
      mediaLibrary: true,
      ratings: true,
      deliveryPartners: true,
      themeCustomization: true,
    },
  },
};
