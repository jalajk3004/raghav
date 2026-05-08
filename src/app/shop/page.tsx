import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export default function ShopPage() {
  return (
    <div className="max-w-container-max mx-auto px-margin py-stack-lg min-h-[70vh]">
      <div className="mb-stack-md flex items-center justify-between border-b border-white/10 pb-stack-sm">
        <h1 className="font-h1 text-h2 text-primary">All Gear</h1>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
        {/* Repeating products to simulate a fuller shop */}
        {products.map((product) => (
          <ProductCard key={product.id + "-2"} product={{...product, id: product.id + "-2", isNew: false}} />
        ))}
      </div>
    </div>
  );
}
