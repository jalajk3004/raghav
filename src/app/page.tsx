"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export default function Home() {
  const shopRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("opacity-100", "translate-y-0");
            entry.target.classList.remove("opacity-0", "translate-y-10");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (shopRef.current) {
      shopRef.current.classList.add(
        "opacity-0",
        "translate-y-10",
        "transition-all",
        "duration-700",
        "ease-out"
      );
      observer.observe(shopRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section className="relative w-full h-[80vh] min-h-[600px] flex items-center bg-[#0A0A0A] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            alt="Hero Background"
            className="w-full h-full object-cover opacity-40 mix-blend-luminosity"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgACtK8zkaIWj4OsnfRfm6phXdfYf5E2qV3tKwkrQBZsVkv2y12gDPIUXReJPVKG3LuB8i8UdH84dFqQYF7PXD278ME8Ngfy8_TLYmG61SCqqgmG6sfct5itBEXh8gKwD-J5cq8CtU3VNPadGTRIJ1p-qh7RW7V_p6ReQTfRQzt53VcgAxxmT7-5nDktSqVHQHWjLmL8-882wXmUHjbcPMC8dQdwJmwWu8aLScWownPV3qjHPXvVFpwbZesDxueh8A0O_Eh2lL-eA"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/50 to-transparent"></div>
        </div>
        <div className="relative z-10 w-full max-w-container-max mx-auto px-margin pt-stack-lg">
          <div className="max-w-2xl">
            <h1 className="font-h1 text-h1 text-primary mb-stack-sm drop-shadow-lg">
              Gear Up For The Game
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-stack-md">
              Premium football equipment for champions.
            </p>
            <Link
              className="inline-flex items-center justify-center bg-primary-container text-[#0A0A0A] font-cta text-cta px-8 py-4 rounded-DEFAULT hover:shadow-[0_0_20px_rgba(204,255,0,0.4)] transition-all duration-300 active:scale-95 uppercase tracking-widest"
              href="#shop"
            >
              Explore Collection
            </Link>
          </div>
        </div>
      </section>
      <section ref={shopRef} className="py-stack-lg bg-[#0A0A0A]" id="shop">
        <div className="max-w-container-max mx-auto px-margin">
          <div className="mb-stack-md flex items-center justify-between border-b border-white/10 pb-stack-sm">
            <h2 className="font-h2 text-h2 text-primary">Featured Gear</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
