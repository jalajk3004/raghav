"use client";

import { useState } from "react";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";

export default function AddToCartButton({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  return (
    <button 
      onClick={handleAddToCart}
      className={`w-full md:w-auto font-cta text-cta py-4 px-12 rounded-DEFAULT transition-all duration-300 active:scale-95 uppercase tracking-widest flex items-center justify-center gap-3 ${
        isAdded 
          ? "bg-green-500 text-black hover:shadow-[0_0_20px_rgba(34,197,94,0.4)]" 
          : "bg-primary-container text-[#0A0A0A] hover:shadow-[0_0_20px_rgba(204,255,0,0.4)]"
      }`}
    >
      <span className="material-symbols-outlined">
        {isAdded ? "check" : "shopping_cart"}
      </span>
      {isAdded ? "Added to Cart" : "Add to Cart"}
    </button>
  );
}
