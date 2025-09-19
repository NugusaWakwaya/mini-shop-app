"use client";
import "./globals.css";
import { CartProvider } from "./context/CartContext";
import { SearchProvider, useSearch } from "./context/SearchContext";
import Link from "next/link";
import React from "react";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50">
        <CartProvider>
          <SearchProvider>
            {/* Main content */}
            <main className="p-6">{children}</main>
          </SearchProvider>
        </CartProvider>
      </body>
    </html>
  );
}

function Header() {
  const { query, setQuery } = useSearch();

  return (
    <header className="flex items-center justify-between bg-white shadow px-6 py-3 rounded-lg">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <svg
          width="36"
          height="36"
          viewBox="0 0 1024 1024"
          xmlns="http://www.w3.org/2000/svg"
          fill="#000"
        >
          <path
            d="M960.1 258.4H245.8l-36.1-169H63.9v44h110.2l26.7 125 100.3 469.9 530 0.4v-44l-494.4-0.3-22.6-105.9H832l128.1-320.1z m-65 44L855.6 401H276.3l-21.1-98.6h639.9zM304.8 534.5L279.7 417h569.5l-47 117.5H304.8z"
            fill="#39393A"
          />
          <path
            d="M375.6 810.6c28.7 0 52 23.3 52 52s-23.3 52-52 52-52-23.3-52-52 23.3-52 52-52m0-20c-39.7 0-72 32.2-72 72s32.2 72 72 72 72-32.2 72-72-32.3-72-72-72zM732 810.6c28.7 0 52 23.3 52 52s-23.3 52-52 52-52-23.3-52-52 23.3-52 52-52m0-20c-39.7 0-72 32.2-72 72s32.2 72 72 72c39.7 0 72-32.2 72-72s-32.3-72-72-72zM447.5 302.4h16v232.1h-16zM652 302.4h16v232.1h-16z"
            fill="#E73B37"
          />
        </svg>
        <h1 className="text-xl font-bold text-gray-800">MyShopping</h1>
      </div>

      {/* Search input with button */}
      <div className="flex items-center gap-2">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products..."
          className="rounded-lg border px-3 py-1 bg-amber-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={() => setQuery(query)}
          className="bg-blue-700 text-white px-4 py-1 rounded-lg hover:bg-blue-800 transition"
        >
          Search
        </button>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        <Link href="/login">
          <button className="px-4 py-1 rounded-lg border hover:bg-gray-100 transition">Login</button>
        </Link>
        <Link href="/cart">
          <button className="px-4 py-1 rounded-lg bg-green-600 text-white hover:bg-green-700 transition">
            Cart
          </button>
        </Link>
      </div>
    </header>
  );
}
