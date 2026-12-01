export type MenuCategory = "all" | "brews" | "plates";

export type ChalkTone = "pink" | "yellow" | "cream";

export interface MenuVariant {
  id: string;
  label: string;
  price: number;
  note?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  chalkTitle: string;
  category: Exclude<MenuCategory, "all">;
  chalkTone: ChalkTone;
  badge?: string;
  prepTime: string;
  prepMinutes: number;
  description: string;
  boardPriceDisplay: string;
  prepPreferences: string[];
  pairsWith: {
    itemId: string;
    variantId: string;
    label: string;
  };
  variants: MenuVariant[];
}

export const CAFE_MENU: MenuItem[] = [
  {
    id: "chai",
    name: "Chai",
    chalkTitle: "CHAI",
    category: "brews",
    chalkTone: "pink",
    badge: "House Favorite",
    prepTime: "4 mins",
    prepMinutes: 4,
    description:
      "Slow-simmered Indian chai brewed fresh in small batches — bold black tea or rich creamy milk style.",
    boardPriceDisplay: "10 / 10",
    prepPreferences: ["Regular Sugar", "Less Sugar", "Extra Kadak"],
    pairsWith: {
      itemId: "maggi",
      variantId: "maggi-plain",
      label: "Pair with Plain Maggi (₹35)",
    },
    variants: [
      { id: "chai-black", label: "Black", price: 10, note: "Bold & spiced" },
      { id: "chai-milk", label: "Milk", price: 10, note: "Classic kadak" },
    ],
  },
  {
    id: "coffee",
    name: "Coffee",
    chalkTitle: "COFFEE",
    category: "brews",
    chalkTone: "pink",
    badge: "30 ml Signature",
    prepTime: "4 mins",
    prepMinutes: 4,
    description:
      "Rich roasted coffee poured hot — crisp black shot to wake up your evening, or velvety frothed milk coffee.",
    boardPriceDisplay: "10 / 20",
    prepPreferences: ["Balanced", "Less Sugar", "Extra Strong"],
    pairsWith: {
      itemId: "french-fries",
      variantId: "fries-regular",
      label: "Pair with French Fries (₹60)",
    },
    variants: [
      { id: "coffee-black", label: "Black", price: 10, note: "Pure roast" },
      { id: "coffee-milk", label: "Milk", price: 20, note: "Smooth & frothy" },
    ],
  },
  {
    id: "maggi",
    name: "Maggi",
    chalkTitle: "MAGGI",
    category: "plates",
    chalkTone: "yellow",
    badge: "Bestseller",
    prepTime: "7 mins",
    prepMinutes: 7,
    description:
      "Steaming cafe-style masala noodles cooked to order — keep it classic plain, load it with garden veggies, or melt in cheese.",
    boardPriceDisplay: "35 / 40 / 60",
    prepPreferences: ["Classic Masala", "Extra Spicy", "Soupy Style"],
    pairsWith: {
      itemId: "chai",
      variantId: "chai-milk",
      label: "Add Milk Chai (₹10)",
    },
    variants: [
      { id: "maggi-plain", label: "Plain", price: 35, note: "Classic masala" },
      { id: "maggi-veg", label: "Veg", price: 40, note: "Garden crunch" },
      { id: "maggi-cheese", label: "Cheese", price: 60, note: "Extra melty" },
    ],
  },
  {
    id: "white-sauce-pasta",
    name: "White Sauce Pasta",
    chalkTitle: "WHITE SAUCE PASTA",
    category: "plates",
    chalkTone: "yellow",
    badge: "Chef's Pick",
    prepTime: "12 mins",
    prepMinutes: 12,
    description:
      "Penne tossed in silky garlic-butter béchamel sauce, sweet corn, bell peppers, oregano, and chili flakes.",
    boardPriceDisplay: "100",
    prepPreferences: ["Creamy Classic", "Extra Chili Flakes", "Extra Herbed"],
    pairsWith: {
      itemId: "coffee",
      variantId: "coffee-milk",
      label: "Add Milk Coffee (₹20)",
    },
    variants: [
      {
        id: "pasta-regular",
        label: "Regular Bowl",
        price: 100,
        note: "Creamy & herbed",
      },
    ],
  },
  {
    id: "french-fries",
    name: "French Fries",
    chalkTitle: "FRENCH FRIES",
    category: "plates",
    chalkTone: "yellow",
    badge: "Crispy Shareable",
    prepTime: "8 mins",
    prepMinutes: 8,
    description:
      "Golden double-fried potato strips dusted with sea salt and mild spice — crisp outside, fluffy inside.",
    boardPriceDisplay: "60",
    prepPreferences: ["Classic Salted", "Extra Crispy", "Spicy Masala Dust"],
    pairsWith: {
      itemId: "coffee",
      variantId: "coffee-milk",
      label: "Add Milk Coffee (₹20)",
    },
    variants: [
      {
        id: "fries-regular",
        label: "Classic Basket",
        price: 60,
        note: "Served hot with dip",
      },
    ],
  },
];

export const CATEGORY_TABS: { id: MenuCategory; label: string }[] = [
  { id: "all", label: "Full Menu" },
  { id: "brews", label: "Chai & Coffee" },
  { id: "plates", label: "Hot Bites & Bowls" },
];
