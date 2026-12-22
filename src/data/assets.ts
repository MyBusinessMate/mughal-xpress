// Central Reusable Asset Registry
// Strictly maps to the verified files in public/images/

export const DISH_IMAGES = {
  apolloFish: "/images/dishes/Apollo-fish.webp",
  butterGarlicNaan: "/images/dishes/Butter-garlic-naan.webp",
  chicken65Biryani: "/images/dishes/Chicken-65-biryani.webp",
  chicken65: "/images/dishes/Chicken-65.webp",
  chickenBiryani: "/images/dishes/Chicken-biryani.webp",
  chickenDumBiryani: "/images/dishes/Chicken-dum-biryani.webp",
  chickenManchurian: "/images/dishes/Chicken-manchurian.webp",
  chickenTikka: "/images/dishes/Chicken-tikka.webp",
  friedPrawns: "/images/dishes/Fried-prawns.webp",
  gobiManchurianDry: "/images/dishes/Gobi-manchurian-dry.webp",
  muttonGheeRoastBiryani: "/images/dishes/Mutton-ghee-roast-biryani.webp",
  paneerButterMasala: "/images/dishes/Paneer-butter-masala.webp",
  paneerTikka: "/images/dishes/Paneer-tikka.webp",
  vegFriedRice: "/images/dishes/Veg-fried-rice.webp",
  vegetableBiryani: "/images/dishes/Vegetable-biryani.webp",
} as const;

// Strictly reserved for the homepage hero carousel ONLY
export const HERO_IMAGES = [
  {
    id: "hero-chicken-65-biryani",
    src: "/images/hero-section/tv-chicken-65-biryani.webp",
    alt: "Chicken 65 Biryani served in traditional style",
    dishName: "Chicken 65 Biryani",
    slug: "/menu/biryani/chicken-65-biryani",
  },
  {
    id: "hero-chicken-dum-biryani",
    src: "/images/hero-section/tv-hyderabadi-chicken-dum-biryani.webp",
    alt: "Hyderabadi Chicken Dum Biryani with aromatic saffron rice",
    dishName: "Chicken Dum Biryani",
    slug: "/menu/biryani/chicken-dum-biryani",
  },
  {
    id: "hero-mutton-ghee-roast-biryani",
    src: "/images/hero-section/tv-mutton-ghee-roast-biryani.webp",
    alt: "Mutton Ghee Roast Biryani rich and spiced",
    dishName: "Mutton Ghee Roast Biryani",
    slug: "/menu/biryani/mutton-ghee-roast-biryani",
  },
  {
    id: "hero-chicken-tikka",
    src: "/images/hero-section/tv-chicken-tikka.webp",
    alt: "Char-grilled Chicken Tikka skewers",
    dishName: "Chicken Tikka",
    slug: "/menu/starters/chicken-tikka",
  },
  {
    id: "hero-apollo-fish",
    src: "/images/hero-section/tv-hyderabadi-apollo-fish.webp",
    alt: "Hyderabadi Apollo Fish tossed in spices and curry leaves",
    dishName: "Apollo Fish",
    slug: "/menu/seafood/apollo-fish",
  },
] as const;

// Section-specific editorial & campaign images
export const SECTION_IMAGES = {
  behindTheHandi: "/images/sections/section-behind-the-handi.webp",
  finalServe: "/images/sections/section-final-serve.webp",
  foodPlatter: "/images/sections/section-food-platter.webp",
  foodPreparation: "/images/sections/section-food-preparation.webp",
  restaurantAtmosphere: "/images/sections/section-restaurant-atmosphere.webp",
  spicePreparation: "/images/sections/section-spice-preparation.webp",
  devilsDenMascot: "/images/sections/section-devils-den-mascot.webp",
  devilsDenIcedCoffee: "/images/sections/section-devils-den-iced-coffee.webp",
  devilsDenChocolateShake: "/images/sections/section-devils-den-chocolate-shake.webp",
  devilsDenSpecialityCoffee: "/images/sections/section-devils-den-speciality-coffee.webp",
} as const;

export const DEVILS_DEN_HERO_IMAGES = {
  coldBrew: "/images/dd-hero-section/devils-cold-brew.webp",
  icedCoffee: "/images/dd-hero-section/devils-iced-coffee.webp",
  mocha: "/images/dd-hero-section/devils-mocha.webp",
  hellfireShake: "/images/dd-hero-section/hellfire-chocolate-shake.webp",
  sinfulStrawberry: "/images/dd-hero-section/sinful-strawberry-frappe.webp",
} as const;

export type AssetType = "image" | "video" | "svg";

export type AssetCategory =
  | "dishes"
  | "homepage-hero"
  | "website-sections"
  | "devils-den"
  | "brand"
  | "promotional";

export interface AssetRecord {
  id: string;
  name: string;
  src: string;
  type: AssetType;
  mimeType: string;
  category: AssetCategory;
  alt: string;
  tags: string[];
  folder: string;
}

export const ASSET_CATALOG: AssetRecord[] = [
  ...Object.entries(DISH_IMAGES).map(([key, src]) => ({
    id: `dish.${key}`,
    name: key,
    src,
    type: "image" as const,
    mimeType: "image/webp",
    category: "dishes" as const,
    alt: key,
    tags: ["dish", "menu"],
    folder: "public/images/dishes",
  })),
  ...HERO_IMAGES.map((h) => ({
    id: `hero.${h.id}`,
    name: h.dishName,
    src: h.src,
    type: "image" as const,
    mimeType: "image/webp",
    category: "homepage-hero" as const,
    alt: h.alt,
    tags: ["hero", "carousel"],
    folder: "public/images/hero-section",
  })),
  ...Object.entries(SECTION_IMAGES).map(([key, src]) => ({
    id: `section.${key}`,
    name: key,
    src,
    type: "image" as const,
    mimeType: "image/webp",
    category: "website-sections" as const,
    alt: key,
    tags: ["section", "editorial"],
    folder: "public/images/sections",
  })),
  ...Object.entries(DEVILS_DEN_HERO_IMAGES).map(([key, src]) => ({
    id: `devils-den.${key}`,
    name: key,
    src,
    type: "image" as const,
    mimeType: "image/webp",
    category: "devils-den" as const,
    alt: `WOLFI'S DEN ${key}`,
    tags: ["devils-den", "drinks"],
    folder: "public/images/dd-hero-section",
  })),
  {
    id: "brand.takeaway-bag",
    name: "Mughal Xpress Takeaway Bag",
    src: "/images/Mughal-Xpress-Takeaway-Bag.webp",
    type: "image",
    mimeType: "image/webp",
    category: "brand",
    alt: "Mughal Xpress Takeaway Bag",
    tags: ["brand", "packaging"],
    folder: "public/images",
  },
];

export function getAsset(assetId: string): AssetRecord | undefined {
  return ASSET_CATALOG.find((a) => a.id === assetId);
}

export function getAssetUrl(assetId: string, fallback = HERO_IMAGES[0].src): string {
  return getAsset(assetId)?.src ?? fallback;
}

export function getAssetsByCategory(category: AssetCategory): AssetRecord[] {
  return ASSET_CATALOG.filter((a) => a.category === category);
}

export function getAllAssets(): AssetRecord[] {
  return ASSET_CATALOG;
}

export function searchAssets(query: string): AssetRecord[] {
  const q = query.trim().toLowerCase();
  if (!q) return ASSET_CATALOG;
  return ASSET_CATALOG.filter(
    (a) =>
      a.id.toLowerCase().includes(q) ||
      a.name.toLowerCase().includes(q) ||
      a.tags.some((t) => t.toLowerCase().includes(q))
  );
}

export function getAssetsByTag(tag: string): AssetRecord[] {
  const t = tag.trim().toLowerCase();
  return ASSET_CATALOG.filter((a) => a.tags.some((x) => x.toLowerCase() === t));
}
