"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Droplets,
  Wind,
  Star,
  ShieldCheck,
  Award,
  Truck,
  HeartHandshake,
  ShoppingBag,
  Flame,
  Play,
  CreditCard,
  Gift,
  Headphones,
  Leaf,
  CheckCircle2,
  X,
} from "lucide-react";
import {
  PRODUCTS,
  DISCOVERY_SETS,
  INCENSE_PRODUCTS,
  ATTAR_GRID_ITEMS,
  PERFUME_GRID_ITEMS,
  VIDEO_STORIES,
  REVIEWS,
  CREDENTIALS,
  MARQUEE_HIGHLIGHTS,
  type FormatVariantId,
  type VideoStory,
} from "@/data/catalog";
import { useCart } from "@/context/CartContext";

const EASE_LUXURY = [0.22, 1, 0.36, 1] as const;

export function HomeClient() {
  const { addItem } = useCart();
  const [previewFormat, setPreviewFormat] = useState<FormatVariantId>("perfume");
  const [setFilter, setSetFilter] = useState<"All" | "For Him" | "For Her">("All");
  const [activeStory, setActiveStory] = useState<VideoStory | null>(null);

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const heroTextY = useTransform(scrollYProgress, [0, 1], ["0%", "6%"]);

  const filteredSets =
    setFilter === "All"
      ? DISCOVERY_SETS
      : DISCOVERY_SETS.filter((s) => s.audience === setFilter);

  return (
    <div className="overflow-x-clip">
      {/* 1. HERO SECTION */}
      <section
        ref={heroRef}
        className="relative min-h-[86vh] flex items-center bg-gradient-to-b from-[#F4EFE6]/80 via-[#FAFAF9] to-[#FAFAF9] pt-8 pb-14 lg:py-12"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Hero Copy */}
          <motion.div
            style={{ y: heroTextY }}
            className="lg:col-span-6 space-y-7 z-10"
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_LUXURY }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-[#E7E2DA] shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#A16207]" />
              <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#57534E]">
                Make This Season Smell Unforgettable
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: EASE_LUXURY }}
              className="font-editorial text-5xl sm:text-6xl lg:text-[68px] font-medium leading-[1.03] tracking-tight text-[#141210]"
            >
              Scents Woven in{" "}
              <span className="italic text-[#A16207]">Pure Gold</span> &amp;{" "}
              Memory.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: EASE_LUXURY }}
              className="text-base sm:text-lg text-[#57534E] max-w-xl leading-relaxed"
            >
              Experience MiR® Perfumery’s 40-year heritage in two timeless
              expressions: <strong className="text-[#141210] font-medium">100% Alcohol-Free Attars</strong> (3ml, 5ml, 10ml) and{" "}
              <strong className="text-[#141210] font-medium">35% Oil Extraits de Parfum</strong> (30ml, 50ml, 100ml).
            </motion.p>

            {/* Festive Coupon Pill */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex flex-wrap items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#F4EFE6] border border-[#E7E2DA] text-xs"
            >
              <span className="font-semibold text-[#7B111A] uppercase tracking-wider">
                20% Off Attars: <code className="font-mono bg-white px-1.5 py-0.5 rounded text-[#141210]">MIR20OFF</code>
              </span>
              <span className="text-[#D6D3D1]">|</span>
              <span className="font-semibold text-[#141210] uppercase tracking-wider">
                10% Off Sitewide: <code className="font-mono bg-white px-1.5 py-0.5 rounded text-[#A16207]">NEW10OFF</code>
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.26, ease: EASE_LUXURY }}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <Link
                href="/product/hibara-elixir"
                className="inline-flex items-center gap-3 px-7 py-4 rounded-full bg-[#141210] text-white text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#A16207] transition-colors duration-300 shadow-lg shadow-[#141210]/15 group"
              >
                <span>Shop HIBARA Variable Edition</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="#prive-line"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full border border-[#D6D3D1] bg-white/80 hover:border-[#141210] text-[#141210] text-xs uppercase tracking-[0.18em] font-semibold transition-all duration-300"
              >
                Explore Privé Line
              </Link>
            </motion.div>
          </motion.div>

          {/* Hero Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.1, ease: EASE_LUXURY }}
            className="lg:col-span-6 relative"
          >
            <div className="relative aspect-[4/4.5] sm:aspect-[16/13] lg:aspect-[4/4.4] rounded-[2rem] overflow-hidden shadow-2xl shadow-[#141210]/15 border border-[#E7E2DA] bg-[#141210]">
              <motion.div style={{ y: heroImageY }} className="w-full h-[112%] -mt-[6%] relative">
                <Image
                  src="/images/hero-perfume.jpg"
                  alt="MiR Perfumery luxury crystal flacon and attar vial on travertine stone"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#141210]/65 via-transparent to-transparent" />

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.45, ease: EASE_LUXURY }}
                className="absolute bottom-5 left-5 right-5 sm:left-6 sm:right-6 p-4 sm:p-5 rounded-2xl bg-white/88 backdrop-blur-xl border border-white/60 shadow-lg flex items-center justify-between gap-4"
              >
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#A16207] font-semibold">
                    Flagship Creation
                  </p>
                  <p className="font-editorial text-xl sm:text-2xl font-semibold text-[#141210]">
                    HIBARA Elixir
                  </p>
                  <p className="text-xs text-[#57534E]">
                    Attar (3–10ml) &amp; Perfume (30–100ml)
                  </p>
                </div>
                <Link
                  href="/product/hibara-elixir"
                  className="shrink-0 px-4 py-2.5 rounded-full bg-[#141210] text-white text-[11px] uppercase tracking-[0.16em] font-semibold hover:bg-[#A16207] transition-colors"
                >
                  From ₹449
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. 8-ITEM TRUST & CREDENTIAL STRIP */}
      <section aria-label="Brand credentials" className="bg-[#F4EFE6]/75 border-y border-[#E7E2DA] py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {CREDENTIALS.map((cred, i) => (
              <motion.div
                key={cred}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-white/80 border border-[#E7E2DA]/80 text-center"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#A16207] shrink-0" />
                <span className="text-[11px] font-semibold tracking-wide text-[#141210] whitespace-nowrap">
                  {cred}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. THE PRIVÉ LINE (ALL 5 SIGNATURE CREATIONS) */}
      <section id="prive-line" className="py-20 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.22em] text-[#A16207] font-semibold">
              The Privé Line
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-medium tracking-tight text-[#141210]">
              Signature Extraits &amp; Attars
            </h2>
            <p className="text-sm sm:text-base text-[#57534E] max-w-xl">
              All five Privé creations—switch between pure alcohol-free Attar oils and 35% Extrait sprays to preview each bottle and price.
            </p>
          </div>

          <div
            role="group"
            aria-label="Preview product format"
            className="inline-flex p-1 rounded-full bg-[#F4EFE6] border border-[#E7E2DA] self-start md:self-auto"
          >
            {(["attar", "perfume"] as const).map((fmt) => {
              const active = previewFormat === fmt;
              return (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => setPreviewFormat(fmt)}
                  className={`relative px-5 py-2 rounded-full text-xs uppercase tracking-[0.16em] font-semibold transition-colors cursor-pointer ${
                    active ? "text-white" : "text-[#57534E] hover:text-[#141210]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="home-format-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#141210]"
                    />
                  )}
                  <span className="relative z-10">
                    {fmt === "attar" ? "Attar (3–10ml)" : "Perfume (30–100ml)"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {PRODUCTS.map((product, index) => {
            const activeVariant = product.variants[previewFormat];
            const starterSize = activeVariant.sizes[0];
            const topSize = activeVariant.sizes[activeVariant.sizes.length - 1];

            return (
              <motion.article
                key={product.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: (index % 3) * 0.08,
                  ease: EASE_LUXURY,
                }}
                className="group bg-white rounded-3xl border border-[#E7E2DA] overflow-hidden flex flex-col hover:shadow-xl hover:shadow-[#141210]/8 transition-shadow duration-500"
              >
                <Link
                  href={`/product/${product.slug}?variant=${previewFormat}`}
                  className="relative aspect-[4/4.3] overflow-hidden bg-[#F4EFE6] block"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeVariant.image}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4, ease: EASE_LUXURY }}
                      className="w-full h-full relative"
                    >
                      <Image
                        src={activeVariant.image}
                        alt={`${product.name} ${activeVariant.name}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </motion.div>
                  </AnimatePresence>

                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[10px] uppercase tracking-[0.16em] font-semibold text-[#141210] border border-white/60">
                    {activeVariant.badge}
                  </span>
                </Link>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[11px] uppercase tracking-[0.18em] text-[#A16207] font-semibold">
                        {product.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#141210]">
                        <Star className="w-3.5 h-3.5 fill-[#C59B27] text-[#C59B27]" />
                        {product.rating}
                      </span>
                    </div>

                    <Link href={`/product/${product.slug}?variant=${previewFormat}`}>
                      <h3 className="font-editorial text-2xl font-semibold text-[#141210] group-hover:text-[#A16207] transition-colors">
                        {product.name}
                      </h3>
                    </Link>
                    <p className="text-xs text-[#57534E] mt-1">{product.inspiredBy}</p>

                    <div className="flex flex-wrap gap-1.5 mt-3.5">
                      {product.notes.top.slice(0, 3).map((note) => (
                        <span
                          key={note.name}
                          className="px-2.5 py-1 rounded-full bg-[#FAFAF9] border border-[#E7E2DA] text-[11px] text-[#57534E]"
                        >
                          {note.name}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#E7E2DA] flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-[#57534E]">
                        {activeVariant.sizes.map((s) => s.size).join(" · ")}
                      </p>
                      <p className="text-base font-semibold text-[#141210]">
                        ₹{starterSize.price.toLocaleString("en-IN")} – ₹
                        {topSize.price.toLocaleString("en-IN")}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          addItem({
                            slug: product.slug,
                            name: product.name,
                            variantId: previewFormat,
                            variantName: activeVariant.name,
                            size: activeVariant.sizes[1].size,
                            price: activeVariant.sizes[1].price,
                            image: activeVariant.image,
                          })
                        }
                        aria-label={`Quick add ${product.name} ${activeVariant.name}`}
                        className="p-2.5 rounded-full border border-[#E7E2DA] hover:border-[#141210] hover:bg-[#141210] hover:text-white transition-colors cursor-pointer"
                      >
                        <ShoppingBag className="w-4 h-4" />
                      </button>
                      <Link
                        href={`/product/${product.slug}?variant=${previewFormat}`}
                        className="px-4 py-2.5 rounded-full bg-[#141210] hover:bg-[#A16207] text-white text-[11px] uppercase tracking-[0.15em] font-semibold transition-colors"
                      >
                        Select Size
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* 4. DUAL-FORMAT CRAFTSMANSHIP SPOTLIGHT */}
      <section className="py-16 bg-[#F4EFE6]/60 border-y border-[#E7E2DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <p className="text-xs uppercase tracking-[0.22em] text-[#A16207] font-semibold">
              Two Ways To Wear
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-medium text-[#141210]">
              Choose Your Concentration
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
              className="p-8 rounded-3xl bg-white border border-[#E7E2DA] flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-2xl bg-[#F4EFE6] flex items-center justify-center text-[#A16207]">
                  <Droplets className="w-5 h-5" />
                </div>
                <span className="inline-block text-[11px] uppercase tracking-[0.18em] text-[#A16207] font-semibold">
                  Variant 01 &bull; 100% Alcohol-Free
                </span>
                <h3 className="font-editorial text-3xl font-semibold text-[#141210]">
                  Artisanal Attar Oils
                </h3>
                <p className="text-sm text-[#57534E] leading-relaxed">
                  Pure concentrated perfume oil crafted for pulse-point ritual. Intimate, velvet-smooth projection that lasts 14–24 hours without evaporating.
                </p>
                <div className="flex gap-2 pt-2">
                  {["3ml", "5ml", "10ml"].map((sz) => (
                    <span
                      key={sz}
                      className="px-3 py-1 rounded-full bg-[#FAFAF9] border border-[#E7E2DA] text-xs font-semibold text-[#141210]"
                    >
                      {sz}
                    </span>
                  ))}
                </div>
              </div>
              <Link
                href="/product/hibara-elixir?variant=attar"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#141210] hover:text-[#A16207] transition-colors"
              >
                <span>Configure Attar Variant</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
              className="p-8 rounded-3xl bg-[#141210] text-white border border-white/10 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-2xl bg-white/10 flex items-center justify-center text-[#C59B27]">
                  <Wind className="w-5 h-5" />
                </div>
                <span className="inline-block text-[11px] uppercase tracking-[0.18em] text-[#C59B27] font-semibold">
                  Variant 02 &bull; 35% Extrait Oil
                </span>
                <h3 className="font-editorial text-3xl font-semibold text-white">
                  Extrait de Parfum Sprays
                </h3>
                <p className="text-sm text-white/75 leading-relaxed">
                  High-oil French atomizer sprays macerated for effortless lift, sparkling top notes, and an unmistakable, room-filling sillage.
                </p>
                <div className="flex gap-2 pt-2">
                  {["30ml", "50ml", "100ml"].map((sz) => (
                    <span
                      key={sz}
                      className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-white"
                    >
                      {sz}
                    </span>
                  ))}
                </div>
              </div>
              <Link
                href="/product/hibara-elixir?variant=perfume"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#C59B27] hover:text-white transition-colors"
              >
                <span>Configure Perfume Variant</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. 6-IN-1 DISCOVERY SETS (FOR HIM & FOR HER) */}
      <section id="discovery-sets" className="py-20 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.22em] text-[#A16207] font-semibold">
              For Him &amp; For Her
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-medium text-[#141210]">
              6-in-1 Fragrance Sets
            </h2>
            <p className="text-sm text-[#57534E]">
              Curated six-scent wardrobes for Gym, Office, Date Night &amp; CEO signatures — ₹599 each.
            </p>
          </div>

          <div className="inline-flex p-1 rounded-full bg-[#F4EFE6] border border-[#E7E2DA] self-start">
            {(["All", "For Him", "For Her"] as const).map((tab) => {
              const active = setFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSetFilter(tab)}
                  className={`relative px-4 py-2 rounded-full text-xs uppercase tracking-[0.15em] font-semibold transition-colors cursor-pointer ${
                    active ? "text-white" : "text-[#57534E] hover:text-[#141210]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="set-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#141210]"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredSets.map((set) => (
              <motion.div
                layout
                key={set.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-3xl border border-[#E7E2DA] overflow-hidden flex flex-col justify-between group hover:shadow-lg transition-shadow"
              >
                <div>
                  <div className="relative aspect-[4/3] bg-[#F4EFE6] overflow-hidden">
                    <Image
                      src={set.image}
                      alt={set.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 text-[10px] uppercase tracking-wider font-semibold text-[#141210]">
                      {set.audience}
                    </span>
                  </div>
                  <div className="p-5 space-y-1.5">
                    <p className="text-[11px] uppercase tracking-wider text-[#A16207] font-semibold">
                      {set.occasion}
                    </p>
                    <h3 className="font-editorial text-xl font-semibold text-[#141210]">
                      {set.title}
                    </h3>
                    <p className="text-xs text-[#57534E]">{set.scentsCount}</p>
                  </div>
                </div>
                <div className="px-5 pb-5 pt-3 border-t border-[#E7E2DA] flex items-center justify-between">
                  <div className="flex items-baseline gap-2">
                    <span className="text-base font-semibold text-[#141210]">
                      ₹{set.price}
                    </span>
                    <span className="text-xs text-[#57534E] line-through">
                      ₹{set.compareAtPrice}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      addItem({
                        slug: set.id,
                        name: `${set.title} (${set.audience})`,
                        variantId: "perfume",
                        variantName: "6-in-1 Set",
                        size: "6 × 10ml",
                        price: set.price,
                        image: set.image,
                      })
                    }
                    className="px-3.5 py-2 rounded-full bg-[#F4EFE6] hover:bg-[#141210] hover:text-white text-[#141210] text-[11px] uppercase tracking-wider font-semibold transition-colors cursor-pointer"
                  >
                    Add Set
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* 6. PREMIUM INCENSE STICKS */}
      <section className="py-20 bg-[#F4EFE6]/65 border-t border-[#E7E2DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.22em] text-[#A16207] font-semibold inline-flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5" />
                <span>Sacred Home Aromas</span>
              </p>
              <h2 className="font-editorial text-4xl font-medium text-[#141210]">
                Premium Incense Sticks
              </h2>
            </div>
            <p className="text-sm text-[#57534E] max-w-md">
              Hand-rolled botanical agarbatti steeped in pure essential oils—zero charcoal harshness.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {INCENSE_PRODUCTS.map((inc, i) => (
              <motion.div
                key={inc.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="bg-white rounded-3xl border border-[#E7E2DA] overflow-hidden flex flex-col justify-between group hover:shadow-lg transition-shadow"
              >
                <div>
                  <div className="relative aspect-[4/3] bg-[#F4EFE6] overflow-hidden">
                    <Image
                      src={inc.image}
                      alt={inc.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-[#141210]/80 backdrop-blur text-[10px] uppercase tracking-wider font-medium text-white">
                      {inc.burnTime}
                    </span>
                  </div>
                  <div className="p-5 space-y-1.5">
                    <p className="text-[11px] uppercase tracking-wider text-[#A16207] font-semibold">
                      {inc.subtitle}
                    </p>
                    <h3 className="font-editorial text-2xl font-semibold text-[#141210]">
                      {inc.name}
                    </h3>
                    <p className="text-xs text-[#57534E] leading-relaxed">
                      {inc.notes}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5 pt-3 border-t border-[#E7E2DA] flex items-center justify-between">
                  <span className="text-base font-semibold text-[#141210]">
                    ₹{inc.price}.00
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      addItem({
                        slug: inc.id,
                        name: inc.name,
                        variantId: "attar",
                        variantName: "Incense Pack",
                        size: "Luxury Box",
                        price: inc.price,
                        image: inc.image,
                      })
                    }
                    className="px-4 py-2 rounded-full bg-[#141210] hover:bg-[#A16207] text-white text-[11px] uppercase tracking-wider font-semibold transition-colors cursor-pointer"
                  >
                    Add to Bag
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. BLACK MARQUEE HIGHLIGHT BAR */}
      <div className="bg-[#141210] text-[#F4EFE6] py-3.5 border-y border-white/10 overflow-hidden">
        <div className="animate-marquee flex items-center gap-10 whitespace-nowrap">
          {[...MARQUEE_HIGHLIGHTS, ...MARQUEE_HIGHLIGHTS].map((item, idx) => (
            <div key={idx} className="flex items-center gap-10">
              <span className="text-xs uppercase tracking-[0.22em] font-medium text-[#F4EFE6]/90">
                {item}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#C59B27]" />
            </div>
          ))}
        </div>
      </div>

      {/* 8. ATTAR FRAGRANCES & PERFUME FRAGRANCES GRIDS */}
      <section className="py-20 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Attar Fragrances */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#A16207] font-semibold">
                100% Alcohol-Free Oils
              </p>
              <h2 className="font-editorial text-4xl font-medium text-[#141210] mt-1">
                Attar Fragrances
              </h2>
            </div>
            <Link
              href="/product/hibara-elixir?variant=attar"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#141210] hover:text-[#A16207] transition-colors"
            >
              <span>Configure Sizes (3ml · 5ml · 10ml)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ATTAR_GRID_ITEMS.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className="group bg-white rounded-3xl border border-[#E7E2DA] overflow-hidden flex flex-col justify-between hover:shadow-lg transition-shadow"
              >
                <Link href={`/product/${item.slug}?variant=attar`} className="block">
                  <div className="relative aspect-square bg-[#F4EFE6] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 text-[10px] uppercase tracking-wider font-semibold text-[#A16207]">
                      Pure Attar
                    </span>
                  </div>
                  <div className="p-5 space-y-1.5">
                    <h3 className="font-editorial text-xl font-semibold text-[#141210] group-hover:text-[#A16207] transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-xs text-[#57534E]">{item.inspiredBy}</p>
                    <p className="text-[11px] font-medium text-[#A16207] pt-1">
                      {item.notes}
                    </p>
                  </div>
                </Link>
                <div className="px-5 pb-5 pt-3 border-t border-[#E7E2DA] flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#141210]">
                    From ₹{item.priceFrom}
                  </span>
                  <Link
                    href={`/product/${item.slug}?variant=attar`}
                    className="px-3.5 py-2 rounded-full bg-[#F4EFE6] hover:bg-[#141210] hover:text-white text-[#141210] text-[11px] uppercase tracking-wider font-semibold transition-colors"
                  >
                    Select Size
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Perfume Fragrances */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#A16207] font-semibold">
                35% Extrait Spray Collection
              </p>
              <h2 className="font-editorial text-4xl font-medium text-[#141210] mt-1">
                Perfume Fragrances
              </h2>
            </div>
            <Link
              href="/product/hibara-elixir?variant=perfume"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#141210] hover:text-[#A16207] transition-colors"
            >
              <span>Configure Sizes (30ml · 50ml · 100ml)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PERFUME_GRID_ITEMS.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className="group bg-white rounded-3xl border border-[#E7E2DA] overflow-hidden flex flex-col justify-between hover:shadow-lg transition-shadow"
              >
                <Link href={`/product/${item.slug}?variant=perfume`} className="block">
                  <div className="relative aspect-square bg-[#F4EFE6] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#141210]/85 text-[10px] uppercase tracking-wider font-semibold text-white">
                      35% Extrait
                    </span>
                  </div>
                  <div className="p-5 space-y-1.5">
                    <h3 className="font-editorial text-xl font-semibold text-[#141210] group-hover:text-[#A16207] transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-xs text-[#57534E]">{item.inspiredBy}</p>
                    <p className="text-[11px] font-medium text-[#A16207] pt-1">
                      {item.notes}
                    </p>
                  </div>
                </Link>
                <div className="px-5 pb-5 pt-3 border-t border-[#E7E2DA] flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#141210]">
                    From ₹{item.priceFrom}
                  </span>
                  <Link
                    href={`/product/${item.slug}?variant=perfume`}
                    className="px-3.5 py-2 rounded-full bg-[#141210] hover:bg-[#A16207] text-white text-[11px] uppercase tracking-wider font-semibold transition-colors"
                  >
                    Select Size
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. ABOUT / HERITAGE, VIDEO STORIES & REVIEWS */}
      <section id="heritage" className="py-20 sm:py-24 bg-[#141210] text-[#F4EFE6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Heritage Quote */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-14 border-b border-white/10">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs uppercase tracking-[0.24em] text-[#C59B27] font-semibold">
                Be The Best of You
              </p>
              <blockquote className="font-editorial text-3xl sm:text-5xl italic font-normal leading-tight text-white">
                “Perfume is like a new dress, it makes you quite simply marvellous.”
              </blockquote>
              <p className="text-sm sm:text-base text-white/70 max-w-2xl leading-relaxed">
                Serving best quality fragrances at honest prices for over 40 years. An ISO-certified house honoured with 10+ prestigious awards and trusted by over 10 Lac patrons from Delhi Gate to the world.
              </p>
            </div>
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              {[
                { icon: Award, value: "40+ Yrs", label: "Perfumery Heritage" },
                { icon: ShieldCheck, value: "ISO 9001", label: "Certified Purity" },
                { icon: HeartHandshake, value: "10 Lac+", label: "Happy Patrons" },
                { icon: Leaf, value: "100%", label: "Vegan & Cruelty Free" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-1.5"
                >
                  <stat.icon className="w-5 h-5 text-[#C59B27] mb-2" />
                  <p className="font-editorial text-2xl sm:text-3xl font-semibold text-white">
                    {stat.value}
                  </p>
                  <p className="text-xs text-white/60">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 10. VIDEO SOCIAL PROOF STRIP */}
          <div className="space-y-8">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#C59B27] font-semibold">
                Patrons Around The World
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-white mt-1">
                Boutique Visits &amp; Fragrance Stories
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {VIDEO_STORIES.map((story, idx) => (
                <motion.button
                  key={story.id}
                  type="button"
                  onClick={() => setActiveStory(story)}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  whileHover={{ y: -4 }}
                  className="group relative aspect-[9/14] rounded-2xl overflow-hidden border border-white/15 bg-black text-left cursor-pointer"
                >
                  <Image
                    src={story.image}
                    alt={story.title}
                    fill
                    sizes="(max-width: 768px) 50vw, 16vw"
                    className="object-cover opacity-80 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-95"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-black/60 text-[10px] text-white/90 font-mono">
                    {story.duration}
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="w-11 h-11 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center text-white group-hover:bg-[#C59B27] group-hover:text-[#141210] transition-colors">
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3">
                    <p className="text-[10px] uppercase tracking-wider text-[#C59B27] font-semibold">
                      {story.origin}
                    </p>
                    <p className="font-editorial text-lg font-medium text-white leading-tight mt-0.5">
                      {story.title}
                    </p>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* 11. CUSTOMER REVIEWS */}
          <div className="space-y-8">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#C59B27] font-semibold">
                Verified Reviews
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-white mt-1">
                Let Our Customers Speak For Us
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {REVIEWS.map((review, i) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: (i % 4) * 0.06 }}
                  className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex gap-1">
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-3.5 h-3.5 fill-[#C59B27] text-[#C59B27]"
                        />
                      ))}
                    </div>
                    <p className="text-sm text-white/85 leading-relaxed">
                      “{review.quote}”
                    </p>
                  </div>
                  <div className="pt-3 border-t border-white/10">
                    <p className="text-sm font-semibold text-white">
                      {review.author}
                    </p>
                    <p className="text-[11px] text-[#C59B27] mt-0.5">
                      {review.product} &bull; {review.location}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 12. BOTTOM SERVICE BADGES */}
      <section aria-label="Service promises" className="bg-[#FAFAF9] border-t border-[#E7E2DA] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Truck, title: "Fast Shipping", desc: "Express Pan-India dispatch" },
            { icon: CreditCard, title: "Quick Payment", desc: "UPI, Cards, RuPay & Wallets" },
            { icon: Gift, title: "Free Sample", desc: "Complimentary vial on orders" },
            { icon: Headphones, title: "Quick Support", desc: "Dedicated fragrance concierge" },
          ].map((service) => (
            <div
              key={service.title}
              className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-[#E7E2DA]"
            >
              <div className="w-11 h-11 rounded-full bg-[#F4EFE6] flex items-center justify-center text-[#A16207] shrink-0">
                <service.icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#141210]">
                  {service.title}
                </h3>
                <p className="text-xs text-[#57534E]">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Video Story Preview Modal */}
      <AnimatePresence>
        {activeStory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveStory(null)}
            className="fixed inset-0 z-50 bg-[#141210]/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm rounded-3xl overflow-hidden bg-[#141210] border border-white/15 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveStory(null)}
                aria-label="Close story preview"
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-black cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="relative aspect-[9/13]">
                <Image
                  src={activeStory.image}
                  alt={activeStory.title}
                  fill
                  sizes="400px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 space-y-2">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#C59B27] font-semibold">
                    {activeStory.origin} &bull; {activeStory.duration}
                  </span>
                  <h3 className="font-editorial text-3xl text-white">
                    {activeStory.title}
                  </h3>
                  <p className="text-sm text-white/80">{activeStory.caption}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
