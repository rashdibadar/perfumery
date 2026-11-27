"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  Droplets,
  Wind,
  Check,
  Plus,
  Minus,
  ShoppingBag,
  ShieldCheck,
  Truck,
  Sparkles,
  ChevronDown,
  ArrowLeft,
} from "lucide-react";
import {
  PRODUCTS,
  type Product,
  type FormatVariantId,
} from "@/data/catalog";
import { useCart } from "@/context/CartContext";

const EASE_LUXURY = [0.22, 1, 0.36, 1] as const;

interface ProductDetailClientProps {
  product: Product;
  initialVariant?: FormatVariantId;
}

export function ProductDetailClient({
  product,
  initialVariant = "attar",
}: ProductDetailClientProps) {
  const { addItem } = useCart();

  const searchParams = useSearchParams();
  const urlVariant = searchParams.get("variant");
  const resolvedInitial: FormatVariantId =
    urlVariant === "perfume" || urlVariant === "attar"
      ? urlVariant
      : initialVariant;

  const [variantId, setVariantId] = useState<FormatVariantId>(resolvedInitial);
  const activeVariant = product.variants[variantId];

  // Default to the middle size (5ml for Attar, 50ml for Perfume) when switching variants
  const [selectedSizeIndex, setSelectedSizeIndex] = useState<number>(1);
  const [quantity, setQuantity] = useState<number>(1);
  const [justAdded, setJustAdded] = useState<boolean>(false);
  const [openAccordion, setOpenAccordion] = useState<string>("story");

  const handleVariantChange = (nextVariant: FormatVariantId) => {
    setVariantId(nextVariant);
    // Keep middle index (5ml or 50ml) for effortless comparison
    setSelectedSizeIndex(1);
  };

  const selectedSize =
    activeVariant.sizes[selectedSizeIndex] ?? activeVariant.sizes[0];
  const savings = selectedSize.compareAtPrice - selectedSize.price;

  const handleAddToCart = () => {
    addItem(
      {
        slug: product.slug,
        name: product.name,
        variantId,
        variantName: activeVariant.name,
        size: selectedSize.size,
        price: selectedSize.price,
        image: activeVariant.image,
      },
      quantity
    );
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  const otherProducts = PRODUCTS.filter((p) => p.slug !== product.slug);

  return (
    <div className="bg-[#FAFAF9] min-h-screen pb-24">
      {/* Top Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4 flex items-center justify-between gap-4">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs text-[#57534E]"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 hover:text-[#141210] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          <span>/</span>
          <span>{product.category}</span>
          <span>/</span>
          <span className="text-[#141210] font-semibold">{product.name}</span>
        </nav>

        <span className="text-[11px] uppercase tracking-[0.18em] text-[#A16207] font-semibold hidden sm:inline">
          SKU: {selectedSize.sku}
        </span>
      </div>

      {/* Main Variable Product Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT: Sticky Animated Gallery */}
          <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-4">
            <div className="relative aspect-[4/4.6] rounded-[2rem] overflow-hidden bg-[#F4EFE6] border border-[#E7E2DA] shadow-xl shadow-[#141210]/8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${product.slug}-${variantId}`}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: EASE_LUXURY }}
                  className="w-full h-full relative"
                >
                  <Image
                    src={activeVariant.image}
                    alt={`${product.name} - ${activeVariant.name} ${selectedSize.size}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Floating Variant Badge */}
              <motion.div
                key={activeVariant.badge}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute top-5 left-5 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-white/60 shadow-sm flex items-center gap-2"
              >
                {variantId === "attar" ? (
                  <Droplets className="w-3.5 h-3.5 text-[#A16207]" />
                ) : (
                  <Wind className="w-3.5 h-3.5 text-[#A16207]" />
                )}
                <span className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#141210]">
                  {activeVariant.badge}
                </span>
              </motion.div>

              {/* Live Size Pill Overlay */}
              <div className="absolute bottom-5 right-5 px-4 py-2 rounded-full bg-[#141210]/85 backdrop-blur-md text-white text-xs font-semibold tracking-wider">
                {activeVariant.name} &bull; {selectedSize.size}
              </div>
            </div>

            {/* Thumbnail Switcher */}
            <div className="grid grid-cols-2 gap-3">
              {(["attar", "perfume"] as const).map((fmt) => {
                const v = product.variants[fmt];
                const isSelected = variantId === fmt;
                return (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => handleVariantChange(fmt)}
                    className={`flex items-center gap-3 p-2.5 rounded-2xl border transition-all cursor-pointer text-left ${
                      isSelected
                        ? "bg-white border-[#141210] shadow-sm"
                        : "bg-white/60 border-[#E7E2DA] hover:bg-white"
                    }`}
                  >
                    <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-[#F4EFE6] shrink-0">
                      <Image
                        src={v.image}
                        alt={v.name}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#141210]">
                        {v.name}
                      </p>
                      <p className="text-[11px] text-[#57534E] truncate">
                        {v.sizes.map((s) => s.size).join(" · ")}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Interactive Variable Configurator */}
          <div className="lg:col-span-6 space-y-7">
            {/* Title & Rating */}
            <div className="space-y-2.5 pb-6 border-b border-[#E7E2DA]">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs uppercase tracking-[0.22em] text-[#A16207] font-semibold">
                  {product.category}
                </span>
                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#141210]">
                  <div className="flex">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-3.5 h-3.5 fill-[#C59B27] text-[#C59B27]"
                      />
                    ))}
                  </div>
                  <span>
                    {product.rating} ({product.reviewCount} reviews)
                  </span>
                </div>
              </div>

              <h1 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-[#141210]">
                {product.name}
              </h1>
              <p className="text-sm text-[#57534E]">{product.inspiredBy}</p>

              {/* Animated Price */}
              <div className="pt-3 flex items-baseline gap-3">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={`${variantId}-${selectedSize.size}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="text-3xl font-semibold text-[#141210]"
                  >
                    ₹{selectedSize.price.toLocaleString("en-IN")}
                  </motion.span>
                </AnimatePresence>
                <span className="text-base text-[#57534E] line-through">
                  ₹{selectedSize.compareAtPrice.toLocaleString("en-IN")}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#A16207]/12 text-[#A16207] text-xs font-semibold">
                  Save ₹{savings}
                </span>
                <span className="text-xs text-[#57534E] ml-auto">
                  Incl. all taxes
                </span>
              </div>
            </div>

            {/* STEP 1: FORMAT VARIANT SELECTOR (ATTAR vs PERFUME) */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs uppercase tracking-[0.18em] font-semibold text-[#141210]">
                  1. Select Format Variant
                </label>
                <span className="text-xs text-[#A16207] font-medium">
                  {activeVariant.subtitle}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {(["attar", "perfume"] as const).map((fmt) => {
                  const v = product.variants[fmt];
                  const isActive = variantId === fmt;
                  return (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => handleVariantChange(fmt)}
                      aria-pressed={isActive}
                      className={`relative p-4 rounded-2xl border text-left transition-colors cursor-pointer ${
                        isActive
                          ? "bg-white border-[#141210] shadow-md"
                          : "bg-white/60 border-[#E7E2DA] hover:bg-white hover:border-[#D6D3D1]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="variant-active-ring"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                          className="absolute inset-0 rounded-2xl ring-2 ring-[#141210] pointer-events-none"
                        />
                      )}
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="inline-flex items-center gap-2 font-editorial text-xl font-semibold text-[#141210]">
                          {fmt === "attar" ? (
                            <Droplets className="w-4 h-4 text-[#A16207]" />
                          ) : (
                            <Wind className="w-4 h-4 text-[#A16207]" />
                          )}
                          {v.name}
                        </span>
                        <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#F4EFE6] text-[#141210] font-semibold">
                          {v.alcoholFree ? "No Alcohol" : "35% Oil"}
                        </span>
                      </div>
                      <p className="text-xs text-[#57534E]">
                        Sizes: {v.sizes.map((s) => s.size).join(", ")}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* STEP 2: SIZE SELECTOR (3ml/5ml/10ml OR 30ml/50ml/100ml) */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs uppercase tracking-[0.18em] font-semibold text-[#141210]">
                  2. Select {activeVariant.name} Size
                </label>
                <span className="text-xs text-[#57534E]">
                  Selected: <strong className="text-[#141210]">{selectedSize.size}</strong>
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={variantId}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-3 gap-3"
                >
                  {activeVariant.sizes.map((sizeObj, idx) => {
                    const isSizeActive = idx === selectedSizeIndex;
                    return (
                      <button
                        key={sizeObj.size}
                        type="button"
                        onClick={() => setSelectedSizeIndex(idx)}
                        aria-pressed={isSizeActive}
                        className={`relative py-3.5 px-3 rounded-2xl border text-center transition-colors cursor-pointer ${
                          isSizeActive
                            ? "border-[#141210] text-white"
                            : "border-[#E7E2DA] bg-white hover:border-[#A16207] text-[#141210]"
                        }`}
                      >
                        {isSizeActive && (
                          <motion.span
                            layoutId="size-active-pill"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 32,
                            }}
                            className="absolute inset-0 rounded-2xl bg-[#141210]"
                          />
                        )}
                        <div className="relative z-10 flex flex-col items-center">
                          <span className="text-base font-semibold">
                            {sizeObj.size}
                          </span>
                          <span
                            className={`text-xs mt-0.5 ${
                              isSizeActive ? "text-white/80" : "text-[#57534E]"
                            }`}
                          >
                            ₹{sizeObj.price.toLocaleString("en-IN")}
                          </span>
                          {sizeObj.tag && (
                            <span
                              className={`mt-1 text-[9px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full ${
                                isSizeActive
                                  ? "bg-[#C59B27] text-[#141210]"
                                  : "bg-[#F4EFE6] text-[#A16207]"
                              }`}
                            >
                              {sizeObj.tag}
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* LIVE VARIANT SPECS */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-[#F4EFE6]/70 border border-[#E7E2DA]">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[#57534E]">
                  Concentration
                </p>
                <p className="text-xs font-semibold text-[#141210] mt-0.5">
                  {activeVariant.concentration}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[#57534E]">
                  Longevity
                </p>
                <p className="text-xs font-semibold text-[#141210] mt-0.5">
                  {activeVariant.longevity}
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-[10px] uppercase tracking-wider text-[#57534E]">
                  Application
                </p>
                <p className="text-xs font-semibold text-[#141210] mt-0.5">
                  {activeVariant.application}
                </p>
              </div>
            </div>

            {/* QUANTITY + ADD TO BAG */}
            <div className="flex items-center gap-3 pt-1">
              <div className="inline-flex items-center rounded-full border border-[#D6D3D1] bg-white h-14 px-2">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="p-2.5 text-[#141210] hover:text-[#A16207] cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center text-sm font-semibold">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="p-2.5 text-[#141210] hover:text-[#A16207] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <motion.button
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                className={`flex-1 h-14 rounded-full text-xs uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2.5 transition-colors duration-300 shadow-lg cursor-pointer ${
                  justAdded
                    ? "bg-[#15803D] text-white shadow-[#15803D]/20"
                    : "bg-[#141210] hover:bg-[#A16207] text-white shadow-[#141210]/15"
                }`}
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>
                      Add to Bag &bull; ₹
                      {(selectedSize.price * quantity).toLocaleString("en-IN")}
                    </span>
                  </>
                )}
              </motion.button>
            </div>

            {/* Trust Micro-Row */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#57534E] pt-1">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#A16207]" />
                Free Pan-India Shipping
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#A16207]" />
                Complimentary Sample Vial
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#A16207]" />
                ISO 9001 Certified
              </span>
            </div>

            {/* OLFACTORY PYRAMID */}
            <div className="p-6 rounded-3xl bg-white border border-[#E7E2DA] space-y-5">
              <h2 className="font-editorial text-2xl font-semibold text-[#141210]">
                Olfactory Architecture
              </h2>

              {(
                [
                  { label: "Top Notes", notes: product.notes.top },
                  { label: "Heart Notes", notes: product.notes.middle },
                  { label: "Base Notes", notes: product.notes.base },
                ] as const
              ).map((tier) => (
                <div key={tier.label} className="space-y-2.5">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#A16207] font-semibold">
                    {tier.label}
                  </p>
                  <div className="space-y-2">
                    {tier.notes.map((note) => (
                      <div key={note.name} className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="font-medium text-[#141210]">
                            {note.name}
                          </span>
                          <span className="text-[#57534E]">
                            {note.intensity}%
                          </span>
                        </div>
                        <div className="h-1.5 rounded-full bg-[#F4EFE6] overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${note.intensity}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, ease: EASE_LUXURY }}
                            className="h-full rounded-full bg-gradient-to-r from-[#A16207] to-[#C59B27]"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* ACCORDIONS */}
            <div className="divide-y divide-[#E7E2DA] border-y border-[#E7E2DA]">
              {[
                {
                  id: "story",
                  title: "Fragrance Story & Format Difference",
                  body: `${product.description} ${activeVariant.description}`,
                },
                {
                  id: "care",
                  title: "Application & Longevity Tips",
                  body:
                    variantId === "attar"
                      ? "Dab a single drop of pure Attar onto warm pulse points (wrists, behind the ears, collarbones). Never rub wrists together so the delicate top florals remain intact."
                      : "Mist 2–3 sprays from 15cm onto pulse points and fabric collars. High 35% Extrait oil maceration ensures enduring projection from morning to midnight.",
                },
              ].map((acc) => {
                const open = openAccordion === acc.id;
                return (
                  <div key={acc.id} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(open ? "" : acc.id)}
                      className="w-full flex items-center justify-between text-left cursor-pointer"
                    >
                      <span className="text-sm font-semibold text-[#141210]">
                        {acc.title}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#57534E] transition-transform duration-300 ${
                          open ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28 }}
                          className="overflow-hidden"
                        >
                          <p className="pt-3 text-sm text-[#57534E] leading-relaxed">
                            {acc.body}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* OTHER VARIABLE CREATIONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#A16207] font-semibold">
              Continue Exploring
            </p>
            <h2 className="font-editorial text-3xl font-medium text-[#141210] mt-1">
              More Variable Editions
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {otherProducts.map((item) => (
            <Link
              key={item.slug}
              href={`/product/${item.slug}?variant=${variantId}`}
              className="group flex items-center gap-5 p-4 rounded-3xl bg-white border border-[#E7E2DA] hover:border-[#A16207] transition-all"
            >
              <div className="relative w-28 h-32 rounded-2xl overflow-hidden bg-[#F4EFE6] shrink-0">
                <Image
                  src={item.defaultImage}
                  alt={item.name}
                  fill
                  sizes="112px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="space-y-1.5">
                <span className="text-[10px] uppercase tracking-[0.18em] text-[#A16207] font-semibold">
                  Attar &amp; Perfume Available
                </span>
                <h3 className="font-editorial text-2xl font-semibold text-[#141210] group-hover:text-[#A16207] transition-colors">
                  {item.name}
                </h3>
                <p className="text-xs text-[#57534E]">{item.shortTagline}</p>
                <p className="text-xs font-semibold text-[#141210] pt-1">
                  From ₹{item.variants.attar.sizes[0].price}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
