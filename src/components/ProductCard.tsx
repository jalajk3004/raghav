import Link from "next/link";
import { Product } from "../data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="bg-[#121212]/80 backdrop-blur-md border border-white/10 rounded-lg overflow-hidden group hover:shadow-[0_0_25px_rgba(204,255,0,0.15)] transition-all duration-300 flex flex-col h-full">
      <div className="relative h-64 bg-[#0A0A0A] overflow-hidden flex items-center justify-center p-8">
        <Link href={`/product/${product.id}`} className="absolute inset-0 z-10"></Link>
        <img
          alt={product.name}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 drop-shadow-2xl"
          src={product.image}
        />
        {product.isNew && (
          <div className="absolute top-4 right-4 bg-primary-container/10 text-primary-container px-3 py-1 rounded-full font-label-bold text-label-bold border border-primary-container/20">
            New
          </div>
        )}
      </div>
      <div className="p-6 flex flex-col flex-grow border-t border-white/5 relative z-20">
        <div className="flex justify-between items-start mb-2">
          <Link href={`/product/${product.id}`} className="hover:text-primary-container transition-colors">
            <h3 className="font-h3 text-h3 text-primary text-2xl">
              {product.name}
            </h3>
          </Link>
          <span className="font-cta text-cta text-primary-container">
            ${product.price}
          </span>
        </div>
        <p className="font-body-md text-body-md text-on-surface-variant mb-6 flex-grow">
          {product.description}
        </p>
        <Link
          href={`/product/${product.id}`}
          className="w-full text-center block bg-transparent border border-primary-container text-primary-container font-cta text-cta py-3 rounded-DEFAULT hover:bg-primary-container hover:text-[#0A0A0A] transition-all duration-300 active:scale-95 uppercase tracking-widest"
        >
          Buy Now
        </Link>
      </div>
    </div>
  );
}
