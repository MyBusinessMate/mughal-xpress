import { SECTION_IMAGES } from "./assets";

export type DrinkCategorySlug =
  | "coffee"
  | "cold-coffee"
  | "milkshakes"
  | "coolers"
  | "specials"
  | "pasta"
  | "pizza"
  | "burgers"
  | "desserts";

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
    description: "Signature WOLFI'S Den creations.",
    image: SECTION_IMAGES.devilsDenSpecialityCoffee,
  },
  {
    slug: "pasta",
    name: "Pasta",
    sinLabel: "PASTA",
    description: "Slow-simmered sauces, silky alfredo, and baked lasagna.",
    image: "/images/wd-menu-images/spaghetti-in-tomato-basil-sauce.png",
  },
  {
    slug: "pizza",
    name: "Pizza",
    sinLabel: "PIZZA",
    description: "Crisp crusts, classic margherita, and spicy chicken diavola.",
    image: "/images/wd-menu-images/classic-margherita-pizza.png",
  },
  {
    slug: "burgers",
    name: "Burgers",
    sinLabel: "BURGERS",
    description: "Crunchy fried chicken stacks built for big appetites.",
    image: "/images/wd-menu-images/double-crispy-chicken-cheese-burger.png",
  },
  {
    slug: "desserts",
    name: "Desserts",
    sinLabel: "DESSERTS",
    description: "Classic Italian tiramisu and trio gelato to close the night.",
    image: "/images/wd-menu-images/classic-italian-tiramisu.png",
  },
];

export const WOLFIES_FOOD_SLUGS = {
  pasta: [
    "spaghetti-in-tomato-basil-sauce",
    "creamy-fettuccine-alfredo",
    "classic-veg-lasagna",
  ],
  pizza: ["classic-margherita-pizza", "spicy-chicken-diavola-pizza"],
  burgers: ["crispy-chicken-burger", "double-crispy-chicken-cheese-burger"],
  desserts: ["classic-italian-tiramisu", "italian-trio-gelato"],
} as const;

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
