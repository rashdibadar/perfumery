"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import type { FormatVariantId } from "@/data/catalog";

export interface CartItem {
  id: string;
  slug: string;
  name: string;
  variantId: FormatVariantId;
  variantName: string;
  size: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  promoCode: string;
  discountRate: number;
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: Omit<CartItem, "id" | "quantity">, qty?: number) => void;
  updateQuantity: (id: string, delta: number) => void;
  removeItem: (id: string) => void;
  applyPromo: (code: string) => { ok: boolean; message: string };
  totalItems: number;
  subtotal: number;
  discountAmount: number;
  total: number;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [discountRate, setDiscountRate] = useState(0);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback(
    (incoming: Omit<CartItem, "id" | "quantity">, qty = 1) => {
      const id = `${incoming.slug}-${incoming.variantId}-${incoming.size}`;
      setItems((prev) => {
        const existing = prev.find((item) => item.id === id);
        if (existing) {
          return prev.map((item) =>
            item.id === id ? { ...item, quantity: item.quantity + qty } : item
          );
        }
        return [...prev, { ...incoming, id, quantity: qty }];
      });
      setIsOpen(true);
    },
    []
  );

  const updateQuantity = useCallback((id: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const applyPromo = useCallback((rawCode: string) => {
    const code = rawCode.trim().toUpperCase();
    if (code === "NEW10OFF") {
      setPromoCode(code);
      setDiscountRate(0.1);
      return { ok: true, message: "10% Festive discount applied." };
    }
    if (code === "MIR20OFF") {
      setPromoCode(code);
      setDiscountRate(0.2);
      return { ok: true, message: "20% Attar & Prive discount applied." };
    }
    return { ok: false, message: "Try NEW10OFF or MIR20OFF." };
  }, []);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountAmount = Math.round(subtotal * discountRate);
  const total = Math.max(0, subtotal - discountAmount);

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        promoCode,
        discountRate,
        openCart,
        closeCart,
        addItem,
        updateQuantity,
        removeItem,
        applyPromo,
        totalItems,
        subtotal,
        discountAmount,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
