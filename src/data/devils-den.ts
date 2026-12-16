import { SECTION_IMAGES } from "./assets";

export type DrinkCategorySlug = "coffee" | "cold-coffee" | "milkshakes" | "coolers" | "specials";

export interface DrinkItem {
  id: string;
  slug: string;
  name: string;
  category: DrinkCategorySlug;
  categoryLabel: string;
  image: string;
  description: string;
  price?: number; // Undefined if not yet configured
  moodTags: string[];
  available: boolean;
}

export const DEVILS_DEN_CATEGORIES: {
  slug: DrinkCategorySlug;
  name: string;
  sinLabel: string;
  description: string;
  image: string;
}[] = [
  {
    slug: "coffee",
    name: "Coffee",
    sinLabel: "STRONG",
    description: "Bold espresso shots & hot brews for questionable decisions.",
    image: SECTION_IMAGES.devilsDenSpecialityCoffee,
  },
  {
    slug: "cold-coffee",
    name: "Cold Coffee",
    sinLabel: "COLD",
    description: "Iced, shaken, and dangerously smooth.",
    image: SECTION_IMAGES.devilsDenIcedCoffee,
  },
  {
    slug: "milkshakes",
    name: "Milkshakes",
    sinLabel: "SWEET",
    description: "Thick, indulgent shakes that don't apologize.",
    image: SECTION_IMAGES.devilsDenChocolateShake,
  },
  {
    slug: "coolers",
    name: "Coolers",
    sinLabel: "EXTRA",
    description: "Crisp, fizzy refreshers to cut through the spice.",
    image: SECTION_IMAGES.devilsDenIcedCoffee,
  },
  {
    slug: "specials",
    name: "Speciality Drinks",
    sinLabel: "UNHINGED",
    description: "Signature Devil's Den creations.",
    image: SECTION_IMAGES.devilsDenSpecialityCoffee,
  },
];

export const CONFESSION_MOODS = [
  { id: "focus", label: "Need a Focus Boost" },
  { id: "low-energy", label: "Running on Low Energy" },
  { id: "treat", label: "Just Here for a Treat" },
  { id: "extra-push", label: "A Little Extra Push" },
  { id: "sweet", label: "Craving Something Sweet" },
];

// Only populate with verified drink menu items when configured.
// Currently empty so UI renders honest, designed configuration states without inventing prices.
export const DEVILS_DEN_DRINKS: DrinkItem[] = [];
