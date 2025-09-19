"use client";
import React, { useState, useEffect } from "react";
import { useCart } from "./context/CartContext";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const currentUser = { id: "59b99db6cfa9a34dcd7885ba" }; // replace with your actual user



const products = [ 
    { id: "59b99db6cfa9a34dcd7885ba1", name: "Wireless Headphones", price: "120", image: "/wirelessheadphones.jpg" },
    { id: "59b99db6cfa9a34dcd7885ba2", name: "Smart Watch", price: "250", image: "/smartwatch.webp" },
    { id: "59b99db6cfa9a34dcd7885ba3", name: "Gaming Laptop", price: "1200", image: "/GammingLaptop.jpg" },
    { id: "59b99db6cfa9a34dcd7885ba4", name: "Running Shoes", price: "90", image: "/runningshoes.webp" },
    { id: "59b99db6cfa9a34dcd7885ba5", name: "Sportswear", price: "150", image: "/sportswear.webp" },
    { id: "59b99db6cfa9a34dcd7885ba6", name: "Smartphone", price: "800", image: "/smartphone.jpg" },
    { id:"59b99db6cfa9a34dcd7885ba7", name: "Sportswear", price: "150", image: "/sportswear.webp" },
    { id: "59b99db6cfa9a34dcd7885ba", name: "Smartphone", price: "800", image: "/smartphone.jpg" },
];
export default function HomePage() {
  const { addToCart } = useCart();
  const [query, setQuery] = useState("");
  const [filteredProducts, setFilteredProducts] = useState(products);

  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setFilteredProducts(
      products.filter((p) =>
        p.name.toLowerCase().includes(query.toLowerCase())
      )
    );
  }, [query]);

  return (

    <div className="min-h-screen">
    <header className="bg-white shadow px-4 sm:px-6 py-3">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <svg
            width="36"
            height="36"
            viewBox="0 0 1024 1024"
            fill="#000"
          >
            <path d="M960.1 258.4H245.8l-36.1-169H63.9v44h110.2l26.7 125 100.3 469.9 530 0.4v-44l-494.4-0.3-22.6-105.9H832l128.1-320.1z m-65 44L855.6 401H276.3l-21.1-98.6h639.9zM304.8 534.5L279.7 417h569.5l-47 117.5H304.8z" fill="#39393A"/>
            <path d="M375.6 810.6c28.7 0 52 23.3 52 52s-23.3 52-52 52-52-23.3-52-52 23.3-52 52-52m0-20c-39.7 0-72 32.2-72 72s32.2 72 72 72 72-32.2 72-72-32.3-72-72-72zM732 810.6c28.7 0 52 23.3 52 52s-23.3 52-52 52-52-23.3-52-52 23.3-52 52-52m0-20c-39.7 0-72 32.2-72 72s32.2 72 72 72c39.7 0 72-32.2 72-72s-32.3-72-72-72zM447.5 302.4h16v232.1h-16zM652 302.4h16v232.1h-16z" fill="#E73B37"/>
          </svg>
          <h1 className="text-xl font-bold text-gray-800">MyShopping</h1>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {/* Search */}
          <div className="flex items-center gap-2">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products..."
              className="w-40 lg:w-60 rounded-lg border px-3 py-1 bg-amber-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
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
              <button className="px-4 py-1 rounded-lg border hover:bg-gray-100 transition">
                Login
              </button>
            </Link>
            <Link href="/cart">
              <button className="px-4 py-1 rounded-lg bg-green-600 text-white hover:bg-green-700 transition">
                Cart
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden mt-3 space-y-3">
         
          {/* Search */}
<div className="flex items-center gap-2 flex-1 max-w-md w-full sm:w-auto">
  <input
    value={query}
    onChange={(e) => setQuery(e.target.value)}
    placeholder="Search products..."
    className="flex-1 min-w-0 rounded-lg border px-3 py-1 bg-amber-100 
               focus:outline-none focus:ring-2 focus:ring-blue-500"
  />
  <button
    onClick={() => setQuery(query)}
    className="whitespace-nowrap bg-blue-700 text-white px-3 sm:px-4 py-1 rounded-lg 
               hover:bg-blue-800 transition text-sm sm:text-base"
  >
    Search
  </button>
</div>

          {/* Actions */}
          <div className="flex flex-col gap-2">
            <Link href="/login">
              <button className="w-full px-4 py-2 rounded-lg border hover:bg-gray-100 transition">
                Login
              </button>
            </Link>
            <Link href="/cart">
              <button className="w-full px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 transition">
                Cart
              </button>
            </Link>
          </div>
        </div>
      )}
    </header>

      {/* Products Grid */}
      <main className="p-6">
        <h2 className="text-2xl font-bold mb-4">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-lg shadow p-4 flex flex-col items-center">
              <img src={product.image} alt={product.name} className="w-full/2 h-40 object-cover rounded-lg mb-3"/>
              <h3 className="text-lg font-semibold">{product.name}</h3>
              <p className="text-gray-600 mb-3">${product.price}</p>
                <button
                  onClick={() => addToCart(currentUser.id, product.id)}
                  className="mt-auto bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                 
                  Buy Now
                </button>

            </div>
          ))}
        </div>
      </main>
    </div>
  );
}