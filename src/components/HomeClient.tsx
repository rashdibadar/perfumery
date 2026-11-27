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
} from "lucide-react";
import {
  PRODUCTS,
  DISCOVERY_SETS,
  REVIEWS,
  CREDENTIALS,
  type FormatVariantId,
} from "@/data/catalog";
import { useCart } from "@/context/CartContext";

const EASE_LUXURY = [0.22, 1, 0.36, 1] as const;

export function HomeClient() {
  const { addItem } = useCart();
  const [previewFormat, setPreviewFormat] = useState<FormatVariantId>("perfume");
  const [setFilter, setSetFilter] = useState<"All" | "For Him" | "For Her">("All");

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
        className="relative min-h-[88vh] flex items-center bg-gradient-to-b from-[#F4EFE6]/70 via-[#FAFAF9] to-[#FAFAF9] pt-8 pb-16 lg:py-12"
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
                40+ Years of Artisanal Perfumery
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
              Experience MiR® Perfumery’s signature creations in two timeless
              expressions: <strong className="text-[#141210] font-medium">100% Alcohol-Free Attars</strong> (3ml, 5ml, 10ml) and{" "}
              <strong className="text-[#141210] font-medium">35% Oil Extraits de Parfum</strong> (30ml, 50ml, 100ml).
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: EASE_LUXURY }}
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

            {/* Quick Format Pills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.34 }}
              className="pt-4 grid grid-cols-2 gap-3 max-w-md"
            >
              <Link
                href="/product/hibara-elixir?variant=attar"
                className="p-3.5 rounded-2xl bg-white/90 border border-[#E7E2DA] hover:border-[#A16207] transition-all group"
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A16207]">
                  <Droplets className="w-3.5 h-3.5" />
                  <span>Pure Attar</span>
                </div>
                <p className="text-xs text-[#57534E] mt-1 group-hover:text-[#141210] transition-colors">
                  3ml &bull; 5ml &bull; 10ml Roll-On
                </p>
              </Link>
              <Link
                href="/product/hibara-elixir?variant=perfume"
                className="p-3.5 rounded-2xl bg-white/90 border border-[#E7E2DA] hover:border-[#A16207] transition-all group"
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#141210]">
                  <Wind className="w-3.5 h-3.5 text-[#A16207]" />
                  <span>Extrait Perfume</span>
                </div>
                <p className="text-xs text-[#57534E] mt-1 group-hover:text-[#141210] transition-colors">
                  30ml &bull; 50ml &bull; 100ml Spray
                </p>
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
            <div className="relative aspect-[4/4.6] sm:aspect-[16/13] lg:aspect-[4/4.5] rounded-[2rem] overflow-hidden shadow-2xl shadow-[#141210]/15 border border-[#E7E2DA] bg-[#141210]">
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
              <div className="absolute inset-0 bg-gradient-to-t from-[#141210]/60 via-transparent to-transparent" />

              {/* Floating Glass Card */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.5, ease: EASE_LUXURY }}
                className="absolute bottom-5 left-5 right-5 sm:left-6 sm:right-6 p-4 sm:p-5 rounded-2xl bg-white/85 backdrop-blur-xl border border-white/60 shadow-lg flex items-center justify-between gap-4"
              >
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#A16207] font-semibold">
                    Flagship Creation
                  </p>
                  <p className="font-editorial text-xl sm:text-2xl font-semibold text-[#141210]">
                    HIBARA Elixir
                  </p>
                  <p className="text-xs text-[#57534E]">
                    Available in Attar &amp; Extrait Spray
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

      {/* 2. MARQUEE CREDENTIAL STRIP */}
      <div className="bg-[#141210] text-[#F4EFE6] py-3.5 border-y border-white/10 overflow-hidden">
        <div className="animate-marquee flex items-center gap-10 whitespace-nowrap">
          {[...CREDENTIALS, ...CREDENTIALS].map((item, idx) => (
            <div key={idx} className="flex items-center gap-10">
              <span className="text-xs uppercase tracking-[0.22em] font-medium text-[#F4EFE6]/90">
                {item}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#C59B27]" />
            </div>
          ))}
        </div>
      </div>

      {/* 3. THE PRIVÉ LINE — ANIMATED VARIABLE SHOWCASE */}
      <section id="prive-line" className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.22em] text-[#A16207] font-semibold">
              The Privé Collection
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-medium tracking-tight text-[#141210]">
              Signature Extraits &amp; Attars
            </h2>
            <p className="text-sm sm:text-base text-[#57534E] max-w-xl">
              Toggle between pure alcohol-free Attar oils and 35% Extrait sprays to preview each creation in your preferred format.
            </p>
          </div>

          {/* Interactive Format Toggle */}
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {PRODUCTS.map((product, index) => {
            const activeVariant = product.variants[previewFormat];
            const starterSize = activeVariant.sizes[0];
            const topSize = activeVariant.sizes[activeVariant.sizes.length - 1];

            return (
              <motion.article
                key={product.slug}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  ease: EASE_LUXURY,
                }}
                className="group bg-white rounded-3xl border border-[#E7E2DA] overflow-hidden flex flex-col hover:shadow-xl hover:shadow-[#141210]/8 transition-shadow duration-500"
              >
                <Link
                  href={`/product/${product.slug}?variant=${previewFormat}`}
                  className="relative aspect-[4/4.5] overflow-hidden bg-[#F4EFE6] block"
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

      {/* 5. 6-IN-1 DISCOVERY SETS */}
      <section id="discovery-sets" className="py-20 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.22em] text-[#A16207] font-semibold">
              Curated Wardrobes
            </p>
            <h2 className="font-editorial text-4xl font-medium text-[#141210]">
              6-in-1 Discovery Sets
            </h2>
          </div>

          <div className="inline-flex p-1 rounded-full bg-[#F4EFE6] border border-[#E7E2DA] self-start">
            {(["All", "For Him", "For Her"] as const).map((tab) => {
              const active = setFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSetFilter(tab)}
                  className={`relative px-4 py-1.5 rounded-full text-xs uppercase tracking-[0.15em] font-semibold transition-colors cursor-pointer ${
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
                className="bg-white rounded-3xl border border-[#E7E2DA] overflow-hidden flex flex-col justify-between group"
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
                        name: set.title,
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

      {/* 6. HERITAGE & REVIEWS */}
      <section id="heritage" className="py-20 sm:py-28 bg-[#141210] text-[#F4EFE6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-14 border-b border-white/10">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs uppercase tracking-[0.24em] text-[#C59B27] font-semibold">
                Be The Best of You
              </p>
              <blockquote className="font-editorial text-3xl sm:text-5xl italic font-normal leading-tight text-white">
                “Perfume is like a new dress, it makes you quite simply marvellous.”
              </blockquote>
              <p className="text-sm sm:text-base text-white/70 max-w-2xl leading-relaxed">
                Serving fine fragrances at honest prices for over 40 years. An ISO-certified house honoured with 10+ national awards and trusted by over 10 Lac patrons across India.
              </p>
            </div>
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              {[
                { icon: Award, value: "40+ Yrs", label: "Perfumery Heritage" },
                { icon: ShieldCheck, value: "ISO 9001", label: "Certified Purity" },
                { icon: HeartHandshake, value: "10 Lac+", label: "Happy Patrons" },
                { icon: Truck, value: "Pan-India", label: "Express Dispatch" },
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

          {/* Patron Reviews */}
          <div className="space-y-8">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-[#C59B27] font-semibold">
                  Patron Stories
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-white mt-1">
                  Let Our Customers Speak For Us
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {REVIEWS.map((review, i) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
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
    </div>
  );
}
