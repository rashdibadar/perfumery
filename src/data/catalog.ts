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
  intensity: number;
}

export interface Product {
  slug: string;
  name: string;
  inspiredBy: string;
  category: "The Privé Line" | "Attar Collection" | "Perfume Collection";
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

export interface IncenseProduct {
  id: string;
  name: string;
  subtitle: string;
  notes: string;
  price: number;
  burnTime: string;
  image: string;
}

export interface QuickFragranceItem {
  slug: string;
  name: string;
  inspiredBy: string;
  notes: string;
  priceFrom: number;
  image: string;
  format: FormatVariantId;
}

export interface VideoStory {
  id: string;
  title: string;
  origin: string;
  duration: string;
  caption: string;
  image: string;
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
      "A bold floral creation wrapped in mystery and warmth. HIBARA opens with the rich elegance of hibiscus and damask rose, blended with creamy vanilla and the dark fruity touch of cassis. Smooth leather and crisp peppermint add depth before settling into soft musk mallow and warm cinnamon.",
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
      "An invigorating coastal escape bottled in luminous sea-glass. Ocean Isle bursts with sparkling citron, blackcurrant, and crushed mint leaves, gliding into velvet apricot and sweet basil before resting on soft ambrette and fig.",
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
    slug: "caffe-luxe",
    name: "CAFFE LUXE",
    inspiredBy: "Inspired by Amore Caffè • Mancera",
    category: "The Privé Line",
    shortTagline: "Roasted Espresso, Amaretto & Vanilla Cream",
    description:
      "Intoxicating, gourmand, and endlessly comforting. Caffe Luxe opens with freshly pulled black espresso and sweet amaretto liqueur, melting into velvety vanilla ice cream, speculoos warmth, and golden brown sugar.",
    rating: 4.9,
    reviewCount: 176,
    defaultImage: "/images/caffe-luxe.jpg",
    attarImage: "/images/hibara-attar.jpg",
    perfumeImage: "/images/caffe-luxe.jpg",
    accentColor: "#78350F",
    notes: {
      top: [
        { name: "Black Espresso", intensity: 95 },
        { name: "Amaretto Accord", intensity: 82 },
      ],
      middle: [
        { name: "Vanilla Cream", intensity: 90 },
        { name: "Spiced Speculoos", intensity: 76 },
      ],
      base: [
        { name: "Brown Sugar", intensity: 84 },
        { name: "Ambergris & Tonka", intensity: 78 },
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
        projection: "Warm, Enveloping Aura",
        application: "Crystal Roll-On & Glass Dipstick",
        alcoholFree: true,
        image: "/images/hibara-attar.jpg",
        description:
          "Rich gourmand espresso and vanilla attar oil that clings to skin like warm cashmere.",
        sizes: [
          { size: "3ml", ml: 3, price: 449, compareAtPrice: 599, sku: "MIR-CAF-AT-03" },
          { size: "5ml", ml: 5, price: 699, compareAtPrice: 899, sku: "MIR-CAF-AT-05", tag: "Most Popular" },
          { size: "10ml", ml: 10, price: 1199, compareAtPrice: 1499, sku: "MIR-CAF-AT-10", tag: "Best Value" },
        ],
      },
      perfume: {
        id: "perfume",
        name: "Perfume",
        subtitle: "Extrait de Parfum Spray",
        badge: "35% Oil Concentration",
        concentration: "35% Extrait Oil",
        longevity: "10 – 14 Hours Projection",
        projection: "Cozy, Compliment-Magnet Trail",
        application: "Fine French Mist Atomizer",
        alcoholFree: false,
        image: "/images/caffe-luxe.jpg",
        description:
          "35% Extrait spray balancing roasted coffee bitterness with addictive creamy vanilla.",
        sizes: [
          { size: "30ml", ml: 30, price: 649, compareAtPrice: 849, sku: "MIR-CAF-PF-30" },
          { size: "50ml", ml: 50, price: 999, compareAtPrice: 1299, sku: "MIR-CAF-PF-50", tag: "Signature" },
          { size: "100ml", ml: 100, price: 1499, compareAtPrice: 1999, sku: "MIR-CAF-PF-100", tag: "Collector" },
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
      "Regal, commanding, and deeply resinous. Don Imperia pairs sacred smoky oud wood with a flash of crimson raspberry and golden saffron, anchored by warm Omani frankincense and ambergris.",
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
  {
    slug: "throne-of-dawn",
    name: "THRONE OF DAWN",
    inspiredBy: "Private Blend • House of MiR Perfumery",
    category: "The Privé Line",
    shortTagline: "Royal Bergamot, White Amber & Aged Sandalwood",
    description:
      "An original Private Blend composed exclusively in the House of MiR. Throne of Dawn marries radiant morning bergamot and cardamom with luminous white amber, Mysore sandalwood, and regal musk.",
    rating: 5.0,
    reviewCount: 142,
    defaultImage: "/images/hero-perfume.jpg",
    attarImage: "/images/hibara-attar.jpg",
    perfumeImage: "/images/hero-perfume.jpg",
    accentColor: "#A16207",
    notes: {
      top: [
        { name: "Royal Bergamot", intensity: 88 },
        { name: "Green Cardamom", intensity: 79 },
      ],
      middle: [
        { name: "White Amber", intensity: 91 },
        { name: "Orris Butter", intensity: 75 },
      ],
      base: [
        { name: "Mysore Sandalwood", intensity: 94 },
        { name: "Imperial Musk", intensity: 85 },
      ],
    },
    variants: {
      attar: {
        id: "attar",
        name: "Attar",
        subtitle: "Pure Concentrated Oil",
        badge: "100% Alcohol-Free",
        concentration: "100% Pure Perfume Oil",
        longevity: "16 – 20 Hours on Skin",
        projection: "Luminous, Noble Aura",
        application: "Crystal Roll-On & Glass Dipstick",
        alcoholFree: true,
        image: "/images/hibara-attar.jpg",
        description:
          "MiR's flagship in-house blend in pure oil form—smooth Mysore sandalwood and white amber.",
        sizes: [
          { size: "3ml", ml: 3, price: 549, compareAtPrice: 699, sku: "MIR-THN-AT-03" },
          { size: "5ml", ml: 5, price: 849, compareAtPrice: 1099, sku: "MIR-THN-AT-05", tag: "Most Popular" },
          { size: "10ml", ml: 10, price: 1399, compareAtPrice: 1799, sku: "MIR-THN-AT-10", tag: "Best Value" },
        ],
      },
      perfume: {
        id: "perfume",
        name: "Perfume",
        subtitle: "Extrait de Parfum Spray",
        badge: "35% Oil Concentration",
        concentration: "35% Extrait Oil",
        longevity: "12 – 15 Hours Projection",
        projection: "Regal All-Day Sillage",
        application: "Fine French Mist Atomizer",
        alcoholFree: false,
        image: "/images/hero-perfume.jpg",
        description:
          "Our signature Private Blend macerated at 35% Extrait strength for effortless sophistication.",
        sizes: [
          { size: "30ml", ml: 30, price: 799, compareAtPrice: 999, sku: "MIR-THN-PF-30" },
          { size: "50ml", ml: 50, price: 1199, compareAtPrice: 1499, sku: "MIR-THN-PF-50", tag: "Signature" },
          { size: "100ml", ml: 100, price: 1799, compareAtPrice: 2299, sku: "MIR-THN-PF-100", tag: "Collector" },
        ],
      },
    },
  },
];

export const DISCOVERY_SETS: DiscoverySet[] = [
  // For Him (4)
  {
    id: "gym-him",
    title: "World-Class Gym Wear Set",
    audience: "For Him",
    occasion: "Active & Fresh",
    price: 599,
    compareAtPrice: 899,
    image: "/images/ocean-isle.jpg",
    scentsCount: "6 × 10ml Discovery Vials",
  },
  {
    id: "date-him",
    title: "Irresistible Date Night Set",
    audience: "For Him",
    occasion: "Evening & Romance",
    price: 599,
    compareAtPrice: 899,
    image: "/images/hibara-perfume.jpg",
    scentsCount: "6 × 10ml Discovery Vials",
  },
  {
    id: "office-him",
    title: "Exclusive Office Wear Set",
    audience: "For Him",
    occasion: "Tailored & Crisp",
    price: 599,
    compareAtPrice: 899,
    image: "/images/caffe-luxe.jpg",
    scentsCount: "6 × 10ml Discovery Vials",
  },
  {
    id: "ceo-him",
    title: "Powerful Signature CEO Set",
    audience: "For Him",
    occasion: "Boardroom & Authority",
    price: 599,
    compareAtPrice: 899,
    image: "/images/don-imperia.jpg",
    scentsCount: "6 × 10ml Discovery Vials",
  },
  // For Her (4)
  {
    id: "ceo-her",
    title: "Signature CEO Collection",
    audience: "For Her",
    occasion: "Power & Elegance",
    price: 599,
    compareAtPrice: 899,
    image: "/images/hibara-attar.jpg",
    scentsCount: "6 × 10ml Discovery Vials",
  },
  {
    id: "date-her",
    title: "Irresistible Date Night Set",
    audience: "For Her",
    occasion: "Velvet Florals",
    price: 599,
    compareAtPrice: 899,
    image: "/images/hibara-perfume.jpg",
    scentsCount: "6 × 10ml Discovery Vials",
  },
  {
    id: "office-her",
    title: "Exclusive Office Wear Set",
    audience: "For Her",
    occasion: "Poised & Graceful",
    price: 599,
    compareAtPrice: 899,
    image: "/images/ocean-isle.jpg",
    scentsCount: "6 × 10ml Discovery Vials",
  },
  {
    id: "gym-her",
    title: "World-Class Gym Wear Set",
    audience: "For Her",
    occasion: "Energizing Citrus",
    price: 599,
    compareAtPrice: 899,
    image: "/images/caffe-luxe.jpg",
    scentsCount: "6 × 10ml Discovery Vials",
  },
];

export const INCENSE_PRODUCTS: IncenseProduct[] = [
  {
    id: "inc-peach",
    name: "Peach Paradise",
    subtitle: "Hand-Rolled Fruit & Floral",
    notes: "Sun-ripened Peach, White Blossom & Honeyed Amber",
    price: 150,
    burnTime: "45 mins / stick",
    image: "/images/incense-sticks.jpg",
  },
  {
    id: "inc-blueberry",
    name: "Blueberry Paradise",
    subtitle: "Botanical Berry Reserve",
    notes: "Wild Blueberry, Soft Musk & Warm Cedar",
    price: 150,
    burnTime: "45 mins / stick",
    image: "/images/incense-sticks.jpg",
  },
  {
    id: "inc-gulab",
    name: "GULAB-E-KHAS",
    subtitle: "Traditional Kannauj Rose",
    notes: "Pure Damask Rose Petals & Sweet Sandalwood",
    price: 100,
    burnTime: "50 mins / stick",
    image: "/images/incense-sticks.jpg",
  },
  {
    id: "inc-loban",
    name: "LOBAN-E-KHAS",
    subtitle: "Sacred Temple Benzoin",
    notes: "Resinous Sambrani Loban, Frankincense & Myrrh",
    price: 100,
    burnTime: "50 mins / stick",
    image: "/images/incense-sticks.jpg",
  },
];

export const ATTAR_GRID_ITEMS: QuickFragranceItem[] = [
  {
    slug: "hibara-elixir",
    name: "Valentino Uomo Born in Roma",
    inspiredBy: "Mineral Salt, Violet Leaf & Smoked Vetiver",
    notes: "3ml · 5ml · 10ml Pure Oil",
    priceFrom: 449,
    image: "/images/hibara-attar.jpg",
    format: "attar",
  },
  {
    slug: "ocean-isle",
    name: "Jeremy Office",
    inspiredBy: "Bergamot, Ambroxan & Crisp Woody Musk",
    notes: "3ml · 5ml · 10ml Pure Oil",
    priceFrom: 449,
    image: "/images/hibara-attar.jpg",
    format: "attar",
  },
  {
    slug: "hibara-elixir",
    name: "Tom Ford Lost Cherry",
    inspiredBy: "Black Cherry, Bitter Almond & Roasted Tonka",
    notes: "3ml · 5ml · 10ml Pure Oil",
    priceFrom: 449,
    image: "/images/hibara-attar.jpg",
    format: "attar",
  },
  {
    slug: "don-imperia",
    name: "BVL Tygar",
    inspiredBy: "Sparkling Grapefruit, Ginger & Ambroxan",
    notes: "3ml · 5ml · 10ml Pure Oil",
    priceFrom: 549,
    image: "/images/hibara-attar.jpg",
    format: "attar",
  },
];

export const PERFUME_GRID_ITEMS: QuickFragranceItem[] = [
  {
    slug: "don-imperia",
    name: "Oudh Maracuja",
    inspiredBy: "Passionfruit, Saffron, Turkish Rose & Oud",
    notes: "30ml · 50ml · 100ml Extrait",
    priceFrom: 799,
    image: "/images/don-imperia.jpg",
    format: "perfume",
  },
  {
    slug: "ocean-isle",
    name: "Gucci Guilty Perfume",
    inspiredBy: "Pink Pepper, Mandarin, Lilac & Patchouli",
    notes: "30ml · 50ml · 100ml Extrait",
    priceFrom: 649,
    image: "/images/ocean-isle.jpg",
    format: "perfume",
  },
  {
    slug: "caffe-luxe",
    name: "Azzaro The Most Wanted",
    inspiredBy: "Cardamom, Toffee Accord & Amberwood",
    notes: "30ml · 50ml · 100ml Extrait",
    priceFrom: 649,
    image: "/images/caffe-luxe.jpg",
    format: "perfume",
  },
  {
    slug: "hibara-elixir",
    name: "Nishane Hacivat",
    inspiredBy: "Pineapple, Bergamot, Oakmoss & Cedar",
    notes: "30ml · 50ml · 100ml Extrait",
    priceFrom: 649,
    image: "/images/hibara-perfume.jpg",
    format: "perfume",
  },
];

export const VIDEO_STORIES: VideoStory[] = [
  {
    id: "v1",
    title: "Patrons from Italy",
    origin: "Milan → Delhi Gate",
    duration: "0:42",
    caption: "Discovering pure artisanal attars at our heritage boutique.",
    image: "/images/hero-perfume.jpg",
  },
  {
    id: "v2",
    title: "Visitors from Poland",
    origin: "Warsaw → Old Delhi",
    duration: "0:38",
    caption: "Testing HIBARA 35% Extrait & Throne of Dawn.",
    image: "/images/hibara-perfume.jpg",
  },
  {
    id: "v3",
    title: "Guests from Punjab",
    origin: "Amritsar → MiR Flagship",
    duration: "0:51",
    caption: "Picking wedding attars & festive gift hampers.",
    image: "/images/hibara-attar.jpg",
  },
  {
    id: "v4",
    title: "Inside Delhi Gate",
    origin: "40+ Years Heritage",
    duration: "0:34",
    caption: "A glimpse into our crystal bottle & oil library.",
    image: "/images/don-imperia.jpg",
  },
  {
    id: "v5",
    title: "The Privé Unboxing",
    origin: "New Delhi",
    duration: "0:29",
    caption: "Ocean Isle & Caffe Luxe collector presentation.",
    image: "/images/ocean-isle.jpg",
  },
  {
    id: "v6",
    title: "6-in-1 Wardrobe",
    origin: "Mumbai",
    duration: "0:45",
    caption: "Six signature scents for gym, office, and date nights.",
    image: "/images/caffe-luxe.jpg",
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
  {
    id: "r5",
    author: "Yash Kumar",
    location: "Chandigarh",
    rating: 5,
    product: "6-in-1 CEO Collection",
    quote:
      "Best value discovery set in India. Every single vial smells expensive and lasts a full workday.",
  },
  {
    id: "r6",
    author: "Mohammad Bilal",
    location: "Hyderabad",
    rating: 5,
    product: "THRONE OF DAWN • 100ml",
    quote:
      "Throne of Dawn is pure royalty. Creamy Mysore sandalwood and amber that draws compliments everywhere I go.",
  },
  {
    id: "r7",
    author: "Sayyeda Saniya",
    location: "Pune",
    rating: 5,
    product: "CAFFE LUXE • 50ml Perfume",
    quote:
      "Smells like an artisanal Italian café—rich espresso and velvety vanilla without being overly sweet.",
  },
  {
    id: "r8",
    author: "Kuldeep Singh",
    location: "Jaipur",
    rating: 5,
    product: "LOBAN-E-KHAS Incense",
    quote:
      "Authentic temple-grade loban and rose incense. Fills the entire home with a calm, meditative aroma.",
  },
];

export const CREDENTIALS = [
  "100% Vegan",
  "Cruelty Free",
  "Premium Quality",
  "Skin Friendly",
  "40+ Years of Exp.",
  "10+ Awards",
  "10 Lac+ Customers",
  "ISO Certified",
];

export const MARQUEE_HIGHLIGHTS = [
  "Organic Ingredients",
  "Unisex Fragrances",
  "High Quality Products",
  "Pan India Delivery",
  "Vast Range of Fragrances & Bottles",
  "35% Extrait Oil Concentration",
  "100% Alcohol-Free Attars",
];

export function getProductBySlug(slug: string): Product {
  return PRODUCTS.find((p) => p.slug === slug) ?? PRODUCTS[0];
}
