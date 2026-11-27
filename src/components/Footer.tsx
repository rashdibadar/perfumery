import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#141210] text-[#F4EFE6] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-baseline gap-1">
              <span className="font-editorial text-3xl font-bold italic text-white">
                MiR
              </span>
              <sup className="text-xs text-[#C59B27]">®</sup>
              <span className="text-[10px] uppercase tracking-[0.26em] text-white/60 ml-2">
                Perfumery Products
              </span>
            </div>
            <p className="text-sm text-white/70 max-w-md leading-relaxed">
              Serving artisanal fragrances, pure alcohol-free Attars, and 35% oil Extraits de Parfum for over 40 years. ISO 9001 certified heritage craftsmanship from Delhi Gate to the world.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {["Visa", "Mastercard", "RuPay", "UPI / GPay", "Paytm"].map((pay) => (
                <span
                  key={pay}
                  className="px-2.5 py-1 rounded border border-white/15 text-[10px] uppercase tracking-wider text-white/70"
                >
                  {pay}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#C59B27] font-semibold">
              Collections
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link href="/product/hibara-elixir" className="hover:text-white transition-colors">
                  HIBARA (Attar & Perfume)
                </Link>
              </li>
              <li>
                <Link href="/product/ocean-isle" className="hover:text-white transition-colors">
                  OCEAN ISLE (Attar & Perfume)
                </Link>
              </li>
              <li>
                <Link href="/product/don-imperia" className="hover:text-white transition-colors">
                  DON IMPERIA (Attar & Perfume)
                </Link>
              </li>
              <li>
                <Link href="/#discovery-sets" className="hover:text-white transition-colors">
                  6-in-1 Discovery Sets
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#C59B27] font-semibold">
              Maison Promises
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>Fast Pan-India Shipping</li>
              <li>Complimentary Sample Vial</li>
              <li>100% Vegan &amp; Cruelty-Free</li>
              <li>40+ Years of Perfumery</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>&copy; 2026 MiR® Perfumery Products. All rights reserved.</p>
          <p>Crafted with precision &bull; Pure Attars &amp; Luxury Extraits</p>
        </div>
      </div>
    </footer>
  );
}
