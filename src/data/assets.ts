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
