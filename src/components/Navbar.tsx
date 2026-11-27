"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Menu, X, Sparkles } from "lucide-react";
import { useCart } from "@/context/CartContext";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "The Privé Line", href: "/#prive-line" },
  { label: "Attar & Perfume", href: "/product/hibara-elixir" },
  { label: "6-in-1 Sets", href: "/#discovery-sets" },
  { label: "Heritage", href: "/#heritage" },
];

export function Navbar() {
  const { totalItems, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Announcement Strip */}
      <div className="bg-[#141210] text-[#F4EFE6] text-[11px] sm:text-xs tracking-[0.16em] uppercase py-2 px-4 text-center border-b border-white/10">
        <span className="inline-flex items-center gap-2">
          <Sparkles className="w-3 h-3 text-[#C59B27]" aria-hidden="true" />
          <span>
            Festive Offer: 10% Off All Products (<strong className="text-[#C59B27]">NEW10OFF</strong>) &bull; 20% Off Attars (<strong className="text-[#C59B27]">MIR20OFF</strong>)
          </span>
        </span>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-500 ${
          scrolled
            ? "bg-[#FAFAF9]/88 backdrop-blur-xl border-b border-[#E7E2DA] shadow-[0_8px_30px_rgba(20,18,16,0.05)]"
            : "bg-[#FAFAF9]/75 backdrop-blur-md border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="lg:hidden p-2 -ml-2 text-[#141210] hover:text-[#A16207] transition-colors cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Desktop Left Links */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.slice(0, 3).map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href.split("#")[0]) && item.href !== "/";
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`relative text-xs uppercase tracking-[0.16em] font-medium transition-colors py-1 ${
                    active ? "text-[#A16207]" : "text-[#141210]/80 hover:text-[#141210]"
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#A16207]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Centered Brand Wordmark */}
          <Link
            href="/"
            className="flex flex-col items-center group focus:outline-none"
            aria-label="MiR Perfumery Products Home"
          >
            <div className="flex items-baseline gap-0.5 leading-none">
              <span className="font-editorial text-2xl sm:text-3xl font-bold italic tracking-tight text-[#141210]">
                M
              </span>
              <span className="relative font-editorial text-2xl sm:text-3xl font-semibold text-[#141210] mx-[1px]">
                ı
                <svg
                  viewBox="0 0 24 24"
                  className="w-2.5 h-2.5 text-[#A16207] absolute -top-0.5 left-1/2 -translate-x-1/2 transition-transform duration-700 group-hover:rotate-90"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 0L14.2 8.2L22.4 6L15.8 11.4L22.4 16.8L14.2 14.6L12 22.8L9.8 14.6L1.6 16.8L8.2 11.4L1.6 6L9.8 8.2Z" />
                </svg>
              </span>
              <span className="font-editorial text-2xl sm:text-3xl font-bold italic tracking-tight text-[#141210]">
                R
              </span>
              <sup className="text-[9px] font-sans font-semibold text-[#57534E] ml-0.5">
                ®
              </sup>
            </div>
            <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.28em] text-[#57534E] mt-0.5">
              Perfumery Products
            </span>
          </Link>

          {/* Desktop Right Links + Cart */}
          <div className="flex items-center gap-6">
            <nav aria-label="Secondary" className="hidden lg:flex items-center gap-7">
              {NAV_LINKS.slice(3).map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-xs uppercase tracking-[0.16em] font-medium text-[#141210]/80 hover:text-[#141210] transition-colors py-1"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Open shopping bag with ${totalItems} items`}
              className="relative inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[#E7E2DA] bg-white/80 hover:border-[#A16207] hover:bg-white transition-all duration-300 cursor-pointer group"
            >
              <ShoppingBag className="w-4 h-4 text-[#141210] group-hover:text-[#A16207] transition-colors" />
              <span className="text-xs font-medium tracking-wider uppercase hidden sm:inline">
                Bag
              </span>
              <motion.span
                key={totalItems}
                initial={{ scale: 0.7 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 25 }}
                className="min-w-5 h-5 px-1.5 rounded-full bg-[#141210] text-white text-[11px] font-semibold flex items-center justify-center"
              >
                {totalItems}
              </motion.span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#141210]/40 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 320 }}
              onClick={(e) => e.stopPropagation()}
              className="w-72 h-full bg-[#FAFAF9] p-6 flex flex-col justify-between shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#E7E2DA]">
                  <span className="font-editorial text-2xl font-bold italic">
                    MiR®
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="p-2 text-[#57534E] hover:text-[#141210] cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="mt-6 flex flex-col gap-4">
                  {NAV_LINKS.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="text-sm uppercase tracking-[0.16em] font-medium text-[#141210] hover:text-[#A16207] py-2 border-b border-[#E7E2DA]/60"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
              <p className="text-xs text-[#57534E] leading-relaxed">
                40+ Years of Artisanal Indian Perfumery. ISO 9001 Certified.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
