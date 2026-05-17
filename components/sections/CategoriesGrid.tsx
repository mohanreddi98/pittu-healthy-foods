"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CATEGORIES } from "@/lib/data";

export default function CategoriesGrid() {
  return (
    <section className="py-20 bg-cream-DEFAULT">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-gold-DEFAULT text-xs font-bold uppercase tracking-widest mb-3">
            Explore Our Range
          </span>
          <h2 className="font-heading font-bold text-4xl lg:text-5xl text-forest-DEFAULT">
            Shop By Category
          </h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">
            From ancient millets to modern superfoods — everything your body needs, curated with care.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
            >
              <Link
                href={`/shop?category=${cat.id}`}
                className="group flex flex-col items-center text-center p-5 bg-white rounded-2xl shadow-[0_2px_16px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_40px_rgba(31,77,54,0.12)] transition-all duration-400 hover:-translate-y-2 cursor-pointer"
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl mb-3 group-hover:scale-110 transition-transform duration-300"
                  style={{ backgroundColor: cat.color + "15" }}
                >
                  {cat.icon}
                </div>
                <h3
                  className="font-heading font-semibold text-sm text-gray-900 group-hover:text-forest-DEFAULT transition-colors leading-tight"
                >
                  {cat.name}
                </h3>
                <p className="text-[11px] text-gray-400 mt-1 leading-tight hidden sm:block">
                  {cat.description}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <Link
            href="/categories"
            className="inline-flex items-center gap-2 text-forest-DEFAULT font-semibold text-sm hover:gap-3 transition-all duration-300"
          >
            View All Categories <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
