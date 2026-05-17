"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingCart, Heart, Star } from "lucide-react";
import type { Product } from "@/lib/data";
import { useStore } from "@/store/useStore";
import toast from "react-hot-toast";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useStore();
  const inWishlist = isInWishlist(product.id);

  function handleAdd() {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      weight: product.weight,
      quantity: 1,
      image: product.image,
      category: product.category,
    });
    toast.success(`${product.name} added to cart!`);
  }

  function handleWishlist() {
    if (inWishlist) {
      removeFromWishlist(product.id);
      toast("Removed from wishlist");
    } else {
      addToWishlist({
        id: product.id,
        name: product.name,
        price: product.price,
        weight: product.weight,
        image: product.image,
        category: product.category,
        rating: product.rating,
      });
      toast.success("Added to wishlist!");
    }
  }

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-2xl overflow-hidden shadow-[0_2px_16px_rgba(0,0,0,0.05)] hover:shadow-[0_12px_40px_rgba(31,77,54,0.12)] transition-shadow duration-300 flex flex-col"
    >
      {/* Image area */}
      <Link href={`/product/${product.slug}`} className="block relative">
        <div
          className="h-40 flex items-center justify-center text-5xl relative overflow-hidden"
          style={{ backgroundColor: product.bgColor }}
        >
          <motion.span
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="filter drop-shadow-lg"
          >
            {product.image}
          </motion.span>

          {/* Badge */}
          {product.badge && (
            <div
              className="absolute top-3 left-3 text-white text-[10px] font-bold px-2 py-0.5 rounded-full"
              style={{ backgroundColor: product.badgeColor || "#1F4D36" }}
            >
              {product.badge}
            </div>
          )}

          {/* Discount */}
          {discount > 0 && (
            <div className="absolute top-3 right-3 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
              -{discount}%
            </div>
          )}
        </div>
      </Link>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1 gap-2">
        <p className="text-[10px] font-bold text-gold-DEFAULT uppercase tracking-wider">{product.category}</p>

        <Link href={`/product/${product.slug}`}>
          <h3 className="font-heading font-bold text-sm text-gray-900 leading-tight hover:text-forest-DEFAULT transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1.5">
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={10}
                className={i < Math.floor(product.rating) ? "fill-gold-DEFAULT text-gold-DEFAULT" : "fill-gray-200 text-gray-200"}
              />
            ))}
          </div>
          <span className="text-[10px] text-gray-400">({product.reviews})</span>
        </div>

        {/* Benefits */}
        {product.benefits.slice(0, 2).map((b) => (
          <span key={b} className="text-[10px] text-forest-DEFAULT bg-forest-DEFAULT/8 px-1.5 py-0.5 rounded-full inline-block w-fit">
            ✓ {b}
          </span>
        ))}

        {/* Price + CTA */}
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-beige-DEFAULT">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-heading font-bold text-base text-forest-DEFAULT">₹{product.price}</span>
              {product.originalPrice > product.price && (
                <span className="text-xs text-gray-400 line-through">₹{product.originalPrice}</span>
              )}
            </div>
            <p className="text-[10px] text-gray-400">{product.weight}</p>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={handleWishlist}
              className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all ${
                inWishlist
                  ? "bg-red-50 border-red-200 text-red-500"
                  : "border-gray-200 text-gray-400 hover:border-red-200 hover:text-red-400"
              }`}
            >
              <Heart size={13} className={inWishlist ? "fill-red-500" : ""} />
            </button>
            <button
              onClick={handleAdd}
              className="w-8 h-8 bg-forest-DEFAULT hover:bg-forest-light text-white rounded-full flex items-center justify-center transition-colors"
            >
              <ShoppingCart size={13} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
