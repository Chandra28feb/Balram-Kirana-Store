export interface CategoryItem {
  id: string;
  title: string;
  image: string;
  iconName:
    | "wheat"
    | "spices"
    | "oil"
    | "snacks"
    | "dairy"
    | "produce"
    | "personalCare"
    | "household";
  description: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  image: string;
  alt: string;
}

export const STORE_INFO = {
  name: "Balram",
  subName: "Kirana Store",
  fullName: "Balram Kirana Store",
  tagline: "Your Trusted Neighbourhood Grocery Store",
  addressLine1: "Village & Post Amdi, Dist. Ambedkar Nagar",
  addressLine2: "Uttar Pradesh – 224139",
  shortAddress: "Village & Post Amdi, Ambedkar Nagar, UP – 224139",
  hoursLabel: "Open Daily",
  hoursTime: "7:00 AM – 8:00 PM",
  googleMapsUrl: "https://maps.app.goo.gl/B17EuNh4RCB2QyJw5",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=26.358430340211378,82.87582526398725&z=15&output=embed",
  latitude: 26.358430340211378,
  longitude: 82.87582526398725,
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://balram-kirana-store.onrender.com",
  /**
   * Future upgrade flag: set to true when online ordering / cart is enabled.
   */
  onlineOrderingEnabled: false,
} as const;

export const NEARBY_LANDMARKS = [
  "In Ghatamtar",
  "Near Smart Kisan Nursery",
  "Near Nut Basti",
  "Near Govind Sahab Mandir",
  "Near Dadhi Chauk",
] as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Why Choose Us", href: "#why-choose-us" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
] as const;

export const HERO_SLIDES = [
  {
    id: "interior",
    image: "/images/hero-store.jpg",
    alt: "Well-stocked shelves inside Balram Kirana Store, Amdi",
    caption: "Well-Stocked Daily Essentials",
  },
  {
    id: "storefront",
    image: "/images/storefront.jpg",
    alt: "Balram Kirana Store exterior storefront in Amdi, Ambedkar Nagar",
    caption: "Your Neighbourhood Storefront",
  },
  {
    id: "produce",
    image: "/images/gallery-produce.jpg",
    alt: "Fresh seasonal fruits and vegetables at Balram Kirana Store",
    caption: "Fresh Fruits & Vegetables",
  },
  {
    id: "counter",
    image: "/images/gallery-counter.jpg",
    alt: "Friendly service and billing counter at Balram Kirana Store",
    caption: "Friendly & Helpful Service",
  },
] as const;

export const HERO_FEATURES = [
  {
    id: "range",
    title: "Wide Range",
    subtitle: "of Daily Essentials",
    icon: "basket" as const,
  },
  {
    id: "quality",
    title: "Quality",
    subtitle: "Products",
    icon: "badge" as const,
  },
  {
    id: "service",
    title: "Friendly",
    subtitle: "Customer Service",
    icon: "users" as const,
  },
  {
    id: "location",
    title: "Convenient",
    subtitle: "Neighbourhood Location",
    icon: "pin" as const,
  },
];

export const PRODUCT_CATEGORIES: CategoryItem[] = [
  {
    id: "atta-rice-dals",
    title: "Atta, Rice & Dals",
    image: "/images/cat-atta-rice.jpg",
    iconName: "wheat",
    description:
      "Fresh chakki atta, basmati & daily rice, toor, moong, chana, and masoor dals.",
  },
  {
    id: "spices-masalas",
    title: "Spices & Masalas",
    image: "/images/cat-spices.jpg",
    iconName: "spices",
    description:
      "Authentic whole spices, haldi, mirch, dhaniya, garam masala, and blended masalas.",
  },
  {
    id: "cooking-oil-ghee",
    title: "Cooking Oil & Ghee",
    image: "/images/cat-oil-ghee.jpg",
    iconName: "oil",
    description:
      "Pure mustard oil, refined oils, groundnut oil, and desi cow & buffalo ghee.",
  },
  {
    id: "snacks-beverages",
    title: "Snacks & Beverages",
    image: "/images/cat-snacks.jpg",
    iconName: "snacks",
    description:
      "Tea, coffee, biscuits, namkeen, cold drinks, juices, and everyday munchies.",
  },
  {
    id: "dairy-products",
    title: "Dairy Products",
    image: "/images/cat-dairy.jpg",
    iconName: "dairy",
    description:
      "Fresh milk, curd, paneer, butter, cheese, and daily dairy essentials.",
  },
  {
    id: "fruits-vegetables",
    title: "Fresh Fruits & Vegetables",
    image: "/images/cat-produce.jpg",
    iconName: "produce",
    description:
      "Seasonal farm-fresh vegetables, leafy greens, and handpicked fruits.",
  },
  {
    id: "personal-care",
    title: "Personal Care",
    image: "/images/cat-personal-care.jpg",
    iconName: "personalCare",
    description:
      "Soaps, shampoos, hair oils, toothpaste, skincare, and daily hygiene products.",
  },
  {
    id: "household-essentials",
    title: "Household Essentials",
    image: "/images/cat-household.jpg",
    iconName: "household",
    description:
      "Detergents, dishwashers, floor cleaners, brooms, and home utility supplies.",
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    id: "quality",
    line1: "Quality",
    line2: "You Can Trust",
    icon: "diamond" as const,
  },
  {
    id: "range",
    line1: "Wide",
    line2: "Product Range",
    icon: "box" as const,
  },
  {
    id: "value",
    line1: "Value",
    line2: "for Money",
    icon: "rupee" as const,
  },
  {
    id: "service",
    line1: "Friendly &",
    line2: "Helpful Service",
    icon: "people" as const,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "aisle-1",
    title: "Well-Stocked Grocery Aisles",
    image: "/images/gallery-aisle-1.jpg",
    alt: "Neatly stocked grocery shelves at Balram Kirana Store",
  },
  {
    id: "produce",
    title: "Fresh Produce Section",
    image: "/images/gallery-produce.jpg",
    alt: "Fresh fruits and vegetables display inside Balram Kirana Store",
  },
  {
    id: "counter",
    title: "Friendly Billing Counter",
    image: "/images/gallery-counter.jpg",
    alt: "Clean billing and checkout counter at Balram Kirana Store",
  },
  {
    id: "aisle-2",
    title: "Bright & Clean Store Interior",
    image: "/images/gallery-aisle-2.jpg",
    alt: "Brightly lit grocery corridor with household essentials",
  },
];
