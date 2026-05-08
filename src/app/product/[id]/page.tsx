import { notFound } from "next/navigation";
import { products } from "@/data/products";
import Link from "next/link";

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  // Try to find product by id, handle mockup duplicates
  const realId = id.endsWith("-2") ? id.replace("-2", "") : id;
  const product = products.find((p) => p.id === realId);

  if (!product) {
    notFound();
  }

  return (
    <div className="max-w-container-max mx-auto px-margin py-stack-lg min-h-[70vh]">
      <Link href="/shop" className="text-primary-container font-cta hover:underline mb-8 inline-flex items-center gap-2">
        <span className="material-symbols-outlined text-sm">arrow_back</span>
        Back to Shop
      </Link>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-md mt-stack-sm">
        <div className="bg-[#0A0A0A] rounded-xl overflow-hidden flex items-center justify-center p-12 border border-white/5 relative">
          <div className="absolute inset-0 bg-gradient-to-tr from-primary-container/5 to-transparent"></div>
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-auto object-contain drop-shadow-2xl relative z-10"
          />
        </div>
        
        <div className="flex flex-col justify-center">
          {product.isNew && (
            <span className="bg-primary-container/10 text-primary-container px-3 py-1 rounded-full font-label-bold text-label-bold border border-primary-container/20 w-fit mb-4">
              New Arrival
            </span>
          )}
          <h1 className="font-h1 text-h2 text-primary mb-2">{product.name}</h1>
          <p className="font-cta text-3xl text-primary-container mb-6">${product.price}</p>
          
          <div className="bg-[#121212]/50 p-6 rounded-lg border border-white/5 mb-8">
            <h3 className="font-label-bold text-label-bold text-primary uppercase tracking-widest mb-2 border-b border-white/10 pb-2">Description</h3>
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
              {product.description}
            </p>
          </div>
          
          <button className="w-full md:w-auto bg-primary-container text-[#0A0A0A] font-cta text-cta py-4 px-12 rounded-DEFAULT hover:shadow-[0_0_20px_rgba(204,255,0,0.4)] transition-all duration-300 active:scale-95 uppercase tracking-widest flex items-center justify-center gap-3">
            <span className="material-symbols-outlined">shopping_cart</span>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
