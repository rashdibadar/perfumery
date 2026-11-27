"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, Trash2, ShoppingBag, Tag, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    subtotal,
    discountAmount,
    total,
    promoCode,
    applyPromo,
  } = useCart();

  const [codeInput, setCodeInput] = useState("");
  const [promoMsg, setPromoMsg] = useState<string | null>(null);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyPromo(codeInput);
    setPromoMsg(res.message);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={closeCart}
          className="fixed inset-0 z-50 bg-[#141210]/45 backdrop-blur-sm flex justify-end"
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 320 }}
            onClick={(e) => e.stopPropagation()}
            aria-label="Shopping bag"
            className="w-full max-w-md h-full bg-[#FAFAF9] shadow-2xl flex flex-col border-l border-[#E7E2DA]"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#E7E2DA] flex items-center justify-between bg-white">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#A16207]" />
                <h2 className="font-editorial text-2xl font-semibold tracking-tight">
                  Your Fragrance Bag
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close bag"
                className="p-2 rounded-full hover:bg-[#F4EFE6] text-[#57534E] hover:text-[#141210] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-[#F4EFE6] flex items-center justify-center mb-4">
                    <ShoppingBag className="w-7 h-7 text-[#A16207]" />
                  </div>
                  <p className="font-editorial text-2xl text-[#141210] mb-2">
                    Your bag is empty
                  </p>
                  <p className="text-sm text-[#57534E] max-w-xs mb-6">
                    Explore our pure alcohol-free Attars and 35% oil concentration Extraits de Parfum.
                  </p>
                  <Link
                    href="/product/hibara-elixir"
                    onClick={closeCart}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#141210] text-white text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#A16207] transition-colors"
                  >
                    Explore HIBARA
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 40 }}
                      transition={{ duration: 0.25 }}
                      className="flex gap-4 p-3.5 rounded-2xl bg-white border border-[#E7E2DA]"
                    >
                      <div className="relative w-20 h-24 rounded-xl overflow-hidden bg-[#F4EFE6] shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-editorial text-lg font-semibold text-[#141210] truncate">
                              {item.name}
                            </h3>
                            <button
                              type="button"
                              onClick={() => removeItem(item.id)}
                              aria-label={`Remove ${item.name}`}
                              className="text-[#57534E] hover:text-[#DC2626] transition-colors cursor-pointer p-0.5"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="text-xs text-[#A16207] font-medium uppercase tracking-wider mt-0.5">
                            {item.variantName} &bull; {item.size}
                          </p>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center rounded-full border border-[#E7E2DA] bg-[#FAFAF9]">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, -1)}
                              aria-label="Decrease quantity"
                              className="p-1.5 text-[#141210] hover:text-[#A16207] cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2.5 text-xs font-semibold">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, 1)}
                              aria-label="Increase quantity"
                              className="p-1.5 text-[#141210] hover:text-[#A16207] cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="text-sm font-semibold text-[#141210]">
                            ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Footer Summary */}
            {items.length > 0 && (
              <div className="p-6 bg-white border-t border-[#E7E2DA] space-y-4">
                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-[#57534E] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={codeInput}
                      onChange={(e) => setCodeInput(e.target.value)}
                      placeholder="Promo code (NEW10OFF / MIR20OFF)"
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-full border border-[#E7E2DA] bg-[#FAFAF9] focus:outline-none focus:border-[#A16207]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-full bg-[#F4EFE6] hover:bg-[#E7E2DA] text-[#141210] text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </form>
                {promoMsg && (
                  <p className="text-xs text-[#A16207] font-medium">{promoMsg}</p>
                )}

                <div className="space-y-1.5 text-sm pt-1">
                  <div className="flex justify-between text-[#57534E]">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toLocaleString("en-IN")}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-[#A16207] font-medium">
                      <span>Discount ({promoCode})</span>
                      <span>−₹{discountAmount.toLocaleString("en-IN")}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-base font-semibold text-[#141210] pt-2 border-t border-[#E7E2DA]">
                    <span>Total (Incl. Taxes)</span>
                    <span>₹{total.toLocaleString("en-IN")}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => alert(`Proceeding to checkout — Total ₹${total.toLocaleString("en-IN")}`)}
                  className="w-full py-3.5 rounded-full bg-[#141210] hover:bg-[#A16207] text-white text-xs uppercase tracking-[0.2em] font-semibold transition-colors duration-300 cursor-pointer"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
