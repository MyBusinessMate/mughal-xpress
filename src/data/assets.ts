// Central Reusable Asset Registry
// Strictly maps to the verified files in public/images/

export const DISH_IMAGES = {
  apolloFish: "/images/dishes/Apollo-fish.png",
  butterGarlicNaan: "/images/dishes/Butter-garlic-naan.png",
  chicken65Biryani: "/images/dishes/Chicken-65-biryani.png",
  chicken65: "/images/dishes/Chicken-65.png",
  chickenBiryani: "/images/dishes/Chicken-biryani.png",
  chickenDumBiryani: "/images/dishes/Chicken-dum-biryani.png",
  chickenManchurian: "/images/dishes/Chicken-manchurian.png",
  chickenTikka: "/images/dishes/Chicken-tikka.png",
  friedPrawns: "/images/dishes/Fried-prawns.png",
  gobiManchurianDry: "/images/dishes/Gobi-manchurian-dry.png",
  muttonGheeRoastBiryani: "/images/dishes/Mutton-ghee-roast-biryani.png",
  paneerButterMasala: "/images/dishes/Paneer-butter-masala.png",
  paneerTikka: "/images/dishes/Paneer-tikka.png",
  vegFriedRice: "/images/dishes/Veg-fried-rice.png",
  vegetableBiryani: "/images/dishes/Vegetable-biryani.png",
} as const;

// Strictly reserved for the homepage hero carousel ONLY
export const HERO_IMAGES = [
  {
    id: "hero-chicken-65-biryani",
    src: "/images/hero-section/tv-chicken-65-biryani.png",
    alt: "Chicken 65 Biryani served in traditional style",
    dishName: "Chicken 65 Biryani",
    slug: "/menu/biryani/chicken-65-biryani",
  },
  {
    id: "hero-chicken-dum-biryani",
    src: "/images/hero-section/tv-hyderabadi-chicken-dum-biryani.png",
    alt: "Hyderabadi Chicken Dum Biryani with aromatic saffron rice",
    dishName: "Chicken Dum Biryani",
    slug: "/menu/biryani/chicken-dum-biryani",
  },
  {
    id: "hero-mutton-ghee-roast-biryani",
    src: "/images/hero-section/tv-mutton-ghee-roast-biryani.png",
    alt: "Mutton Ghee Roast Biryani rich and spiced",
    dishName: "Mutton Ghee Roast Biryani",
    slug: "/menu/biryani/mutton-ghee-roast-biryani",
  },
  {
    id: "hero-chicken-tikka",
    src: "/images/hero-section/tv-chicken-tikka.png",
    alt: "Char-grilled Chicken Tikka skewers",
    dishName: "Chicken Tikka",
    slug: "/menu/starters/chicken-tikka",
  },
  {
    id: "hero-apollo-fish",
    src: "/images/hero-section/tv-hyderabadi-apollo-fish.png",
    alt: "Hyderabadi Apollo Fish tossed in spices and curry leaves",
    dishName: "Apollo Fish",
    slug: "/menu/seafood/apollo-fish",
  },
] as const;

// Section-specific editorial & campaign images
export const SECTION_IMAGES = {
  behindTheHandi: "/images/sections/section-behind-the-handi.png",
  finalServe: "/images/sections/section-final-serve.png",
  foodPlatter: "/images/sections/section-food-platter.png",
  foodPreparation: "/images/sections/section-food-preparation.png",
  restaurantAtmosphere: "/images/sections/section-restaurant-atmosphere.png",
  spicePreparation: "/images/sections/section-spice-preparation.png",
  devilsDenMascot: "/images/sections/section-devils-den-mascot.png",
  devilsDenIcedCoffee: "/images/sections/section-devils-den-iced-coffee.png",
  devilsDenChocolateShake: "/images/sections/section-devils-den-chocolate-shake.png",
  devilsDenSpecialityCoffee: "/images/sections/section-devils-den-speciality-coffee.png",
} as const;
