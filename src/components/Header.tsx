"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useState, useEffect } from "react";

export default function Header() {
  const pathname = usePathname();
  const { cartCount } = useCart();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isActive = (path: string) => {
    return pathname === path 
      ? "border-b-2 border-primary-container text-primary-container" 
      : "text-on-surface hover:text-primary-container";
  };

  return (
    <header className="docked full-width top-0 sticky z-50 border-b border-white/5 shadow-sm bg-surface/80 backdrop-blur-[15px]">
      <nav className="flex justify-between items-center w-full px-margin py-4 max-w-container-max mx-auto">
        <Link
          className="flex items-center gap-2 text-h3 font-h1 italic tracking-tighter text-primary-container"
          href="/"
        >
          <img
            alt="Elite Striker Logo"
            className="h-8 w-auto"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAqse1AMgFKVsGnV1wMurVpLTaEwUKVuliigWLIwcBXNh01eJ3h47IAAnV8Fkk-uyhxA_XS-doo7ci7yBTH8sO-ohF6IY_-V6NUGYWzz4xmlqzu3iuXEB_D4eUHo1Zk9qaO-uTX0OHhGiPXP7a-BuhHiBtqq4mY0rd0xx4ZJ23Mv217jfaWrDTYr05uakbxMLRXYdwQ1t2V0T3MyytZVov_KyP8Wf4KdQoLLYV3zMR0EQVB3bAp8YKk8hQUKTEDQx6Ob0HefT-NsY"
          />
          ELITE STRIKER
        </Link>
        <div className="hidden md:flex items-center gap-unit">
          <Link
            className={`font-cta pb-1 px-4 py-2 transition-all duration-300 active:scale-95 uppercase tracking-widest ${isActive("/")}`}
            href="/"
          >
            Home
          </Link>
          <Link
            className={`font-cta pb-1 px-4 py-2 transition-all duration-300 active:scale-95 uppercase tracking-widest ${isActive("/shop")}`}
            href="/shop"
          >
            Shop
          </Link>
          <Link
            className={`font-cta pb-1 px-4 py-2 transition-all duration-300 active:scale-95 uppercase tracking-widest ${isActive("/about")}`}
            href="/about"
          >
            About
          </Link>
          <Link
            className={`font-cta pb-1 px-4 py-2 transition-all duration-300 active:scale-95 uppercase tracking-widest ${isActive("/contact")}`}
            href="/contact"
          >
            Contact
          </Link>
        </div>
        <div className="flex items-center gap-gutter text-primary-fixed">
          <Link href="/checkout" className="relative hover:text-primary-container transition-all duration-300 active:scale-95 flex items-center justify-center p-2 rounded-full hover:bg-white/5">
            <span className="material-symbols-outlined" data-icon="shopping_cart">
              shopping_cart
            </span>
            {mounted && cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-primary-container text-[#0A0A0A] text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center translate-x-1 -translate-y-1">
                {cartCount}
              </span>
            )}
          </Link>
          <button className="hover:text-primary-container transition-all duration-300 active:scale-95 flex items-center justify-center p-2 rounded-full hover:bg-white/5">
            <span className="material-symbols-outlined" data-icon="account_circle">
              account_circle
            </span>
          </button>
        </div>
      </nav>
    </header>
  );
}
