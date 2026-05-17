"use client";

import Link from "next/link";
import { ShoppingBag, Star } from "lucide-react";
import type { Product } from "@/lib/data";
import { useStore } from "@/store/useStore";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const addToCart = useStore((state) => state.addToCart);
  const openCart = useStore((state) => state.openCart);

  function handleAdd() {
    addToCart(product);
    openCart();
  }

  return (
    <article className="overflow-hidden rounded-lg border border-ink/10 bg-white shadow-sm">
      <Link
        href={`/product/${product.slug}`}
        className="product-pack block p-5"
        style={{ "--pack-color": product.color } as React.CSSProperties}
      >
        <span className="relative z-10 rounded-md bg-white/90 px-2 py-1 text-xs font-bold text-leaf">
          {product.badge}
        </span>
        <div className="relative z-10 mt-16">
          <p className="text-xs font-bold uppercase text-berry">{product.category}</p>
          <h3 className="mt-2 min-h-12 text-lg font-bold leading-6 text-ink">{product.name}</h3>
        </div>
      </Link>
      <div className="p-5">
        <p className="min-h-12 text-sm leading-6 text-ink/65">{product.shortDescription}</p>
        <div className="mt-4 flex items-center justify-between">
          <div>
            <p className="text-lg font-bold text-ink">Rs. {product.price}</p>
            <p className="text-xs text-ink/55">{product.packSize}</p>
          </div>
          <span className="flex items-center gap-1 text-sm font-bold text-saffron">
            <Star size={15} fill="currentColor" />
            {product.rating}
          </span>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="focus-ring mt-5 flex w-full items-center justify-center gap-2 rounded-md bg-leaf px-4 py-3 text-sm font-bold text-white"
        >
          <ShoppingBag size={17} />
          Add to cart
        </button>
      </div>
    </article>
  );
}
