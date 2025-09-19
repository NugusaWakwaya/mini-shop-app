"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface CartItem {
  id: string;
  product:string;
  userId: string;
  productId: string;
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (userId: string, productId: string) => void;
  removeFromCart: (cartId: string) => void;
  fetchCart: (userId: string) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  const fetchCart = async (userId: string) => {
    const res = await fetch(`/api/cart/get?userId=${userId}`);
    const data = await res.json();
    setCart(data.cart || []);


  };

  const addToCart = async (userId: string, productId: string) => {
    const res = await fetch("/api/cart/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, productId }),
    });
    if (res.ok) {
      alert("Product added to cart!");
      fetchCart(userId);
    } else {
      const error = await res.json();
      alert("Failed to add: " + error.error);
    }
  };

  const removeFromCart = async (cartId: string) => {
    const res = await fetch("/api/cart/remove", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cartId }),
    });
    if (res.ok) {
      setCart(cart.filter((item) => item.id !== cartId));
    }
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, fetchCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
};
