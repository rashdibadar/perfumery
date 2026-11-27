export type FormatVariantId = "attar" | "perfume";

export interface SizeOption {
  size: string;
  ml: number;
  price: number;
  compareAtPrice: number;
  sku: string;
  tag?: string;
}

export interface FormatVariant {
  id: FormatVariantId;
  name: string;
  subtitle: string;
  badge: string;
  concentration: string;
  longevity: string;
  projection: string;
  application: string;
  alcoholFree: boolean;
  image: string;
  description: string;
  sizes: SizeOption[];
}

export interface ScentNote {
  name: string;
  intensity: number; // 1-100
}

export interface Product {
  slug: string;
  name: string;
  inspiredBy: string;
  category: "The Privé Line" | "Attar & Perfume" | "Signature Blend";
  shortTagline: string;
  description: string;
  rating: number;
  reviewCount: number;
  defaultImage: string;
  attarImage: string;
  perfumeImage: string;
  accentColor: string;
  notes: {
    top: ScentNote[];
    middle: ScentNote[];
    base: ScentNote[];
  };
  variants: Record<FormatVariantId, FormatVariant>;
}

export interface DiscoverySet {
  id: string;
  title: string;
  audience: "For Him" | "For Her";
  occasion: string;
  price: number;
  compareAtPrice: number;
  image: string;
  scentsCount: string;
}

export interface Review {
  id: string;
  author: string;
  location: string;
  rating: number;
  product: string;
  quote: string;
}

export const PRODUCTS: Product[] = [
  {
    slug: "hibara-elixir",
    name: "HIBARA",
    inspiredBy: "Inspired by Hibiscus Mahajád • Maison Crivelli",
    category: "The Privé Line",
    shortTagline: "Opulent Hibiscus, Damask Rose & Warm Vanilla",
    description:
      "A bold floral creation wrapped in mystery and warmth. HIBARA opens with the rich elegance of hibiscus and damask rose, blended with creamy vanilla and the dark fruity touch of cassis. As the fragrance evolves, smooth leather and crisp peppermint add captivating depth before settling into soft musk mallow and warm cinnamon.",
    rating: 4.9,
    reviewCount: 248,
    defaultImage: "/images/hibara-perfume.jpg",
    attarImage: "/images/hibara-attar.jpg",
    perfumeImage: "/images/hibara-perfume.jpg",
    accentColor: "#7B111A",
    notes: {
      top: [
        { name: "Hibiscus", intensity: 92 },
        { name: "Damask Rose", intensity: 86 },
        { name: "Cassis", intensity: 74 },
      ],
      middle: [
        { name: "Smooth Leather", intensity: 78 },
        { name: "Peppermint", intensity: 64 },
        { name: "Madagascar Vanilla", intensity: 88 },
      ],
      base: [
        { name: "Musk Mallow", intensity: 84 },
        { name: "Ceylon Cinnamon", intensity: 72 },
      ],
    },
    variants: {
      attar: {
        id: "attar",
        name: "Attar",
        subtitle: "Pure Concentrated Oil",
        badge: "100% Alcohol-Free",
        concentration: "100% Pure Perfume Oil",
        longevity: "14 – 18 Hours on Skin",
        projection: "Intimate, Velvet Aura",
        application: "Crystal Roll-On & Glass Dipstick",
        alcoholFree: true,
        image: "/images/hibara-attar.jpg",
        description:
          "Crafted in the 40-year MiR tradition: zero alcohol, ultra-dense botanical & floral oil that melts into pulse points for all-day, skin-hugging richness.",
        sizes: [
          { size: "3ml", ml: 3, price: 449, compareAtPrice: 599, sku: "MIR-HIB-AT-03" },
          { size: "5ml", ml: 5, price: 699, compareAtPrice: 899, sku: "MIR-HIB-AT-05", tag: "Most Popular" },
          { size: "10ml", ml: 10, price: 1199, compareAtPrice: 1499, sku: "MIR-HIB-AT-10", tag: "Best Value" },
        ],
      },
      perfume: {
        id: "perfume",
        name: "Perfume",
        subtitle: "Extrait de Parfum Spray",
        badge: "35% Oil Concentration",
        concentration: "35% Extrait Oil",
        longevity: "10 – 14 Hours Projection",
        projection: "Radiant, Room-Filling Trail",
        application: "Fine French Mist Atomizer",
        alcoholFree: false,
        image: "/images/hibara-perfume.jpg",
        description:
          "Macerated with an exquisite 35% oil concentration in fine perfumery spirit for effortless misting, airy top-note lift, and unmistakable sillage.",
        sizes: [
          { size: "30ml", ml: 30, price: 649, compareAtPrice: 849, sku: "MIR-HIB-PF-30" },
          { size: "50ml", ml: 50, price: 999, compareAtPrice: 1299, sku: "MIR-HIB-PF-50", tag: "Signature" },
          { size: "100ml", ml: 100, price: 1499, compareAtPrice: 1999, sku: "MIR-HIB-PF-100", tag: "Collector" },
        ],
      },
    },
  },
  {
    slug: "ocean-isle",
    name: "OCEAN ISLE",
    inspiredBy: "Inspired by Pacific Chill • Louis Vuitton",
    category: "The Privé Line",
    shortTagline: "Sunlit Citron, Crisp Mint & Coastal Fig",
    description:
      "An invigorating coastal escape bottled in luminous sea-glass. Ocean Isle bursts with sparkling citron, blackcurrant, and crushed mint leaves, gliding into a heart of apricot and basil before resting on soft ambrette and fig.",
    rating: 4.8,
    reviewCount: 192,
    defaultImage: "/images/ocean-isle.jpg",
    attarImage: "/images/hibara-attar.jpg",
    perfumeImage: "/images/ocean-isle.jpg",
    accentColor: "#0F766E",
    notes: {
      top: [
        { name: "Calabrian Citron", intensity: 94 },
        { name: "Crushed Mint", intensity: 82 },
        { name: "Blackcurrant", intensity: 76 },
      ],
      middle: [
        { name: "Velvet Apricot", intensity: 85 },
        { name: "Sweet Basil", intensity: 68 },
      ],
      base: [
        { name: "Coastal Fig", intensity: 79 },
        { name: "Ambrette Seed", intensity: 75 },
      ],
    },
    variants: {
      attar: {
        id: "attar",
        name: "Attar",
        subtitle: "Pure Concentrated Oil",
        badge: "100% Alcohol-Free",
        concentration: "100% Pure Perfume Oil",
        longevity: "12 – 16 Hours on Skin",
        projection: "Crisp, Cooling Aura",
        application: "Crystal Roll-On & Glass Dipstick",
        alcoholFree: true,
        image: "/images/hibara-attar.jpg",
        description:
          "Alcohol-free concentrated oil that keeps citrus and coastal herbs vibrant on warm skin all day without evaporation.",
        sizes: [
          { size: "3ml", ml: 3, price: 449, compareAtPrice: 599, sku: "MIR-OCI-AT-03" },
          { size: "5ml", ml: 5, price: 699, compareAtPrice: 899, sku: "MIR-OCI-AT-05", tag: "Most Popular" },
          { size: "10ml", ml: 10, price: 1199, compareAtPrice: 1499, sku: "MIR-OCI-AT-10", tag: "Best Value" },
        ],
      },
      perfume: {
        id: "perfume",
        name: "Perfume",
        subtitle: "Extrait de Parfum Spray",
        badge: "35% Oil Concentration",
        concentration: "35% Extrait Oil",
        longevity: "9 – 12 Hours Projection",
        projection: "Breezy, Uplifting Sillage",
        application: "Fine French Mist Atomizer",
        alcoholFree: false,
        image: "/images/ocean-isle.jpg",
        description:
          "35% oil concentration Extrait spray engineered for radiant citrus sparkle and enduring coastal freshness.",
        sizes: [
          { size: "30ml", ml: 30, price: 649, compareAtPrice: 849, sku: "MIR-OCI-PF-30" },
          { size: "50ml", ml: 50, price: 999, compareAtPrice: 1299, sku: "MIR-OCI-PF-50", tag: "Signature" },
          { size: "100ml", ml: 100, price: 1499, compareAtPrice: 1999, sku: "MIR-OCI-PF-100", tag: "Collector" },
        ],
      },
    },
  },
  {
    slug: "don-imperia",
    name: "DON IMPERIA",
    inspiredBy: "Inspired by Ombre Nomade • Louis Vuitton",
    category: "The Privé Line",
    shortTagline: "Smoked Agarwood, Saffron & Dark Raspberry",
    description:
      "Regal, commanding, and deeply resinous. Don Imperia pairs sacred smoky oud wood with a flash of crimson raspberry and golden saffron, anchored by warm incense and ambergris.",
    rating: 4.9,
    reviewCount: 314,
    defaultImage: "/images/don-imperia.jpg",
    attarImage: "/images/hibara-attar.jpg",
    perfumeImage: "/images/don-imperia.jpg",
    accentColor: "#92400E",
    notes: {
      top: [
        { name: "Kashmiri Saffron", intensity: 90 },
        { name: "Dark Raspberry", intensity: 74 },
      ],
      middle: [
        { name: "Smoked Agarwood (Oud)", intensity: 96 },
        { name: "Turkish Rose", intensity: 72 },
      ],
      base: [
        { name: "Omani Frankincense", intensity: 88 },
        { name: "Ambergris & Birch", intensity: 86 },
      ],
    },
    variants: {
      attar: {
        id: "attar",
        name: "Attar",
        subtitle: "Pure Concentrated Oil",
        badge: "100% Alcohol-Free",
        concentration: "100% Pure Perfume Oil",
        longevity: "18 – 24 Hours on Skin",
        projection: "Deep, Royal Presence",
        application: "Crystal Roll-On & Glass Dipstick",
        alcoholFree: true,
        image: "/images/hibara-attar.jpg",
        description:
          "Pure resinous oud and saffron attar oil aged for velvety depth and extraordinary longevity.",
        sizes: [
          { size: "3ml", ml: 3, price: 549, compareAtPrice: 699, sku: "MIR-DON-AT-03" },
          { size: "5ml", ml: 5, price: 849, compareAtPrice: 1099, sku: "MIR-DON-AT-05", tag: "Most Popular" },
          { size: "10ml", ml: 10, price: 1399, compareAtPrice: 1799, sku: "MIR-DON-AT-10", tag: "Best Value" },
        ],
      },
      perfume: {
        id: "perfume",
        name: "Perfume",
        subtitle: "Extrait de Parfum Spray",
        badge: "35% Oil Concentration",
        concentration: "35% Extrait Oil",
        longevity: "12 – 16 Hours Projection",
        projection: "Commanding Evening Trail",
        application: "Fine French Mist Atomizer",
        alcoholFree: false,
        image: "/images/don-imperia.jpg",
        description:
          "35% Extrait de Parfum spray delivering an unforgettable trail of smoked oud, incense, and saffron.",
        sizes: [
          { size: "30ml", ml: 30, price: 799, compareAtPrice: 999, sku: "MIR-DON-PF-30" },
          { size: "50ml", ml: 50, price: 1199, compareAtPrice: 1499, sku: "MIR-DON-PF-50", tag: "Signature" },
          { size: "100ml", ml: 100, price: 1799, compareAtPrice: 2299, sku: "MIR-DON-PF-100", tag: "Collector" },
        ],
      },
    },
  },
];

export const DISCOVERY_SETS: DiscoverySet[] = [
  {
    id: "ceo-men",
    title: "CEO Fragrance Collection",
    audience: "For Him",
    occasion: "Boardroom & Signature",
    price: 599,
    compareAtPrice: 899,
    image: "/images/don-imperia.jpg",
    scentsCount: "6 × 10ml Discovery Vials",
  },
  {
    id: "date-men",
    title: "Irresistible Date Night Set",
    audience: "For Him",
    occasion: "Evening & Romance",
    price: 599,
    compareAtPrice: 899,
    image: "/images/hibara-perfume.jpg",
    scentsCount: "6 × 10ml Discovery Vials",
  },
  {
    id: "ceo-women",
    title: "Signature CEO Collection",
    audience: "For Her",
    occasion: "Power & Elegance",
    price: 599,
    compareAtPrice: 899,
    image: "/images/hibara-attar.jpg",
    scentsCount: "6 × 10ml Discovery Vials",
  },
  {
    id: "date-women",
    title: "Irresistible Date Night Set",
    audience: "For Her",
    occasion: "Velvet Florals",
    price: 599,
    compareAtPrice: 899,
    image: "/images/ocean-isle.jpg",
    scentsCount: "6 × 10ml Discovery Vials",
  },
];

export const REVIEWS: Review[] = [
  {
    id: "r1",
    author: "Samina Farooqi",
    location: "New Delhi",
    rating: 5,
    product: "HIBARA • 100ml Perfume",
    quote:
      "The 35% oil concentration is no joke — two sprays on my coat lasted through an entire winter wedding weekend. Truly rivals niche Parisian houses.",
  },
  {
    id: "r2",
    author: "Saquib Javed Khan",
    location: "Mumbai",
    rating: 5,
    product: "DON IMPERIA • 10ml Attar",
    quote:
      "Pure, smooth oud without any harsh synthetic edge. The 10ml crystal attar sits in my pocket and projects effortlessly for 16+ hours.",
  },
  {
    id: "r3",
    author: "Shivali Gupta",
    location: "Bengaluru",
    rating: 5,
    product: "OCEAN ISLE • 50ml Perfume",
    quote:
      "Fresh, sparkling citron and mint that actually survives humid weather. MiR has been our family's trusted perfumery for years.",
  },
  {
    id: "r4",
    author: "Ali Arshad",
    location: "Lucknow",
    rating: 5,
    product: "HIBARA • 5ml Attar",
    quote:
      "Ordered the 5ml attar first to test and immediately came back for the 100ml bottle. Packaging, presentation, and sillage are extraordinary.",
  },
];

export const CREDENTIALS = [
  "40+ Years of Heritage",
  "ISO 9001 Certified",
  "35% Extrait Oil",
  "100% Vegan & Cruelty Free",
  "10 Lac+ Happy Patrons",
  "10+ National Awards",
  "Skin-Friendly Botanicals",
  "Pan-India Express Delivery",
];

export function getProductBySlug(slug: string): Product {
  return PRODUCTS.find((p) => p.slug === slug) ?? PRODUCTS[0];
}
