export interface OfficialCategorySeed {
  id: string;
  name: string;
  slug: string;
  displayOrder: number;
}

export interface OfficialMenuItemSeed {
  id: string;
  name: string;
  slug: string;
  categoryId: string;
  categoryName: string;
  price: string;
  description: string;
  displayOrder: number;
}

export const OFFICIAL_MENU_CATEGORIES: OfficialCategorySeed[] = [
  {
    id: "non-veg-snacks-dry",
    name: "Non Veg Snacks (Dry)",
    slug: "non-veg-snacks-dry",
    displayOrder: 1,
  },
  {
    id: "non-veg-curries",
    name: "Non Veg Curries",
    slug: "non-veg-curries",
    displayOrder: 2,
  },
  {
    id: "chinese-fast-food",
    name: "Chinese Fast Food",
    slug: "chinese-fast-food",
    displayOrder: 3,
  },
  {
    id: "rice-items",
    name: "Rice Items",
    slug: "rice-items",
    displayOrder: 4,
  },
  {
    id: "vanilla",
    name: "Vanilla",
    slug: "vanilla",
    displayOrder: 5,
  },
  {
    id: "cones",
    name: "Cones",
    slug: "cones",
    displayOrder: 6,
  },
  {
    id: "special",
    name: "Special",
    slug: "special",
    displayOrder: 7,
  },
  {
    id: "beverage",
    name: "Beverage",
    slug: "beverage",
    displayOrder: 8,
  },
];

function slugifyItem(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const RAW_ITEMS: Array<{ categoryId: string; categoryName: string; name: string; price: string }> = [
  // CATEGORY 01 — NON VEG SNACKS (DRY) (3 items)
  { categoryId: "non-veg-snacks-dry", categoryName: "Non Veg Snacks (Dry)", name: "Chicken Manchiria", price: "₹270" },
  { categoryId: "non-veg-snacks-dry", categoryName: "Non Veg Snacks (Dry)", name: "Chilly Chicken", price: "₹270" },
  { categoryId: "non-veg-snacks-dry", categoryName: "Non Veg Snacks (Dry)", name: "Ginger Chicken", price: "₹270" },

  // CATEGORY 02 — NON VEG CURRIES (6 items)
  { categoryId: "non-veg-curries", categoryName: "Non Veg Curries", name: "Butter Chicken", price: "₹300" },
  { categoryId: "non-veg-curries", categoryName: "Non Veg Curries", name: "Chicken Masala", price: "₹300" },
  { categoryId: "non-veg-curries", categoryName: "Non Veg Curries", name: "Kadai Chicken", price: "₹300" },
  { categoryId: "non-veg-curries", categoryName: "Non Veg Curries", name: "Dum Ka Mutton", price: "₹400" },
  { categoryId: "non-veg-curries", categoryName: "Non Veg Curries", name: "Chicken 65 Semi Gravy", price: "₹270" },
  { categoryId: "non-veg-curries", categoryName: "Non Veg Curries", name: "Chilly Chicken Semi Gravy", price: "₹270" },

  // CATEGORY 03 — CHINESE FAST FOOD (8 items)
  { categoryId: "chinese-fast-food", categoryName: "Chinese Fast Food", name: "Double Egg Chicken Noodles", price: "₹130" },
  { categoryId: "chinese-fast-food", categoryName: "Chinese Fast Food", name: "Chicken Noodles", price: "₹120" },
  { categoryId: "chinese-fast-food", categoryName: "Chinese Fast Food", name: "Egg Noodles", price: "₹100" },
  { categoryId: "chinese-fast-food", categoryName: "Chinese Fast Food", name: "Veg Noodles", price: "₹90" },
  { categoryId: "chinese-fast-food", categoryName: "Chinese Fast Food", name: "Veg Manchuria Noodles", price: "₹110" },
  { categoryId: "chinese-fast-food", categoryName: "Chinese Fast Food", name: "Paneer Noodles", price: "₹150" },
  { categoryId: "chinese-fast-food", categoryName: "Chinese Fast Food", name: "Mix Noodles", price: "₹170" },
  { categoryId: "chinese-fast-food", categoryName: "Chinese Fast Food", name: "Shezwan Noodles", price: "₹180" },

  // CATEGORY 04 — RICE ITEMS (10 items)
  { categoryId: "rice-items", categoryName: "Rice Items", name: "Double Egg Chicken Fried Rice", price: "₹130" },
  { categoryId: "rice-items", categoryName: "Rice Items", name: "Chicken Fried Rice", price: "₹120" },
  { categoryId: "rice-items", categoryName: "Rice Items", name: "Egg Fried Rice", price: "₹100" },
  { categoryId: "rice-items", categoryName: "Rice Items", name: "Veg Fried Rice", price: "₹90" },
  { categoryId: "rice-items", categoryName: "Rice Items", name: "Zeera Rice", price: "₹110" },
  { categoryId: "rice-items", categoryName: "Rice Items", name: "Veg Manchuria Fried Rice", price: "₹110" },
  { categoryId: "rice-items", categoryName: "Rice Items", name: "Paneer Fried Rice", price: "₹170" },
  { categoryId: "rice-items", categoryName: "Rice Items", name: "Mix Fried Rice", price: "₹170" },
  { categoryId: "rice-items", categoryName: "Rice Items", name: "Shezwan Fried Rice", price: "₹170" },
  { categoryId: "rice-items", categoryName: "Rice Items", name: "Plane Rice", price: "₹60" },

  // CATEGORY 05 — VANILLA (11 items)
  { categoryId: "vanilla", categoryName: "Vanilla", name: "Strawberry", price: "₹15" },
  { categoryId: "vanilla", categoryName: "Vanilla", name: "Butterscotch", price: "₹20" },
  { categoryId: "vanilla", categoryName: "Vanilla", name: "Pista", price: "₹25" },
  { categoryId: "vanilla", categoryName: "Vanilla", name: "Chocobar", price: "₹20" },
  { categoryId: "vanilla", categoryName: "Vanilla", name: "Mango Duet", price: "₹25" },
  { categoryId: "vanilla", categoryName: "Vanilla", name: "Raspberry Duet", price: "₹25" },
  { categoryId: "vanilla", categoryName: "Vanilla", name: "Feast (Frostick)", price: "₹35" },
  { categoryId: "vanilla", categoryName: "Vanilla", name: "Kulfi Stick", price: "₹30" },
  { categoryId: "vanilla", categoryName: "Vanilla", name: "Epic (Choco Almond)", price: "₹50" },
  { categoryId: "vanilla", categoryName: "Vanilla", name: "Malai Kulfi Stick", price: "₹30" },
  { categoryId: "vanilla", categoryName: "Vanilla", name: "Pista Badam Kulfi", price: "₹30" },

  // CATEGORY 06 — CONES (4 items)
  { categoryId: "cones", categoryName: "Cones", name: "Butter Scotch", price: "₹40" },
  { categoryId: "cones", categoryName: "Cones", name: "Chocolate", price: "₹40" },
  { categoryId: "cones", categoryName: "Cones", name: "Pista Cone", price: "₹35" },
  { categoryId: "cones", categoryName: "Cones", name: "Vanilla", price: "₹35" },

  // CATEGORY 07 — SPECIAL (3 items)
  { categoryId: "special", categoryName: "Special", name: "Cassata", price: "₹55" },
  { categoryId: "special", categoryName: "Special", name: "Matka Kulfi", price: "₹60" },
  { categoryId: "special", categoryName: "Special", name: "Almond Fudge", price: "₹50" },

  // CATEGORY 08 — BEVERAGE (3 items)
  { categoryId: "beverage", categoryName: "Beverage", name: "Cool Drink", price: "₹25" },
  { categoryId: "beverage", categoryName: "Beverage", name: "Water Bottle", price: "₹25" },
  { categoryId: "beverage", categoryName: "Beverage", name: "Goli Soda", price: "" },
];

export const OFFICIAL_MENU_ITEMS: OfficialMenuItemSeed[] = RAW_ITEMS.map((item, idx) => {
  const slug = slugifyItem(item.name);
  return {
    id: slug,
    name: item.name,
    slug,
    categoryId: item.categoryId,
    categoryName: item.categoryName,
    price: item.price,
    description: "",
    displayOrder: idx + 1,
  };
});
