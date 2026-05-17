"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/lib/data";
import ProductCard from "@/components/shop/ProductCard";

export default function BestSellers() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const featured = PRODUCTS.filter((p) => p.featured);

  const scroll = (dir: "left" | "right") => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir === "right" ? 280 : -280, behavior: "smooth" });
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold-DEFAULT text-xs font-bold uppercase tracking-widest block mb-2">
              Customer Favourites
            </span>
            <h2 className="font-heading font-bold text-4xl lg:text-5xl text-forest-DEFAULT">
              Best Sellers
            </h2>
            <p className="text-gray-500 mt-2 text-sm max-w-md">
              Tried, loved, and reordered. Our most popular products, hand-picked for you.
            </p>
          </motion.div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex gap-2">
              <button
                onClick={() => scroll("left")}
                className="w-10 h-10 bg-cream-DEFAULT hover:bg-beige-DEFAULT rounded-full flex items-center justify-center transition-colors"
              >
                <ChevronLeft size={18} className="text-forest-DEFAULT" />
              </button>
              <button
                onClick={() => scroll("right")}
                className="w-10 h-10 bg-forest-DEFAULT hover:bg-forest-light rounded-full flex items-center justify-center transition-colors"
              >
                <ChevronRight size={18} className="text-white" />
              </button>
            </div>
            <Link
              href="/shop"
              className="hidden sm:inline-flex items-center gap-1.5 text-forest-DEFAULT font-semibold text-sm hover:gap-3 transition-all"
            >
              View All <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Scrollable row */}
        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory"
          style={{ scrollbarWidth: "none" }}
        >
          {featured.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex-shrink-0 w-64 snap-start"
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>

        {/* Mobile view all */}
        <div className="text-center mt-6 sm:hidden">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 px-6 py-3 bg-forest-DEFAULT text-white font-semibold rounded-full text-sm"
          >
            View All Products <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
