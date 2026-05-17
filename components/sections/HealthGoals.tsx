"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { HEALTH_GOALS, PRODUCTS } from "@/lib/data";
import ProductCard from "@/components/shop/ProductCard";

export default function HealthGoals() {
  const [activeGoal, setActiveGoal] = useState(HEALTH_GOALS[0].id);

  const filteredProducts = PRODUCTS.filter(
    (p) => p.healthGoals.includes(activeGoal)
  ).slice(0, 4);

  const activeGoalData = HEALTH_GOALS.find((g) => g.id === activeGoal);

  return (
    <section className="py-20 bg-cream-DEFAULT">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-gold-DEFAULT text-xs font-bold uppercase tracking-widest block mb-2">
            Personalized Nutrition
          </span>
          <h2 className="font-heading font-bold text-4xl lg:text-5xl text-forest-DEFAULT">
            Shop by Health Goal
          </h2>
          <p className="text-gray-500 mt-3 max-w-lg mx-auto">
            Tell us what you&apos;re working towards and we&apos;ll show you exactly what your body needs.
          </p>
        </motion.div>

        {/* Goal tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {HEALTH_GOALS.map((goal, i) => (
            <motion.button
              key={goal.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setActiveGoal(goal.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${activeGoal === goal.id
                  ? "bg-forest-DEFAULT text-white shadow-[0_8px_24px_rgba(31,77,54,0.3)]"
                  : "bg-white text-gray-600 hover:bg-cream-DEFAULT border border-gray-100"
                }`}
            >
              <span>{goal.icon}</span>
              {goal.name}
            </motion.button>
          ))}
        </div>

        {/* Active goal banner */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeGoal}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="mb-8 flex items-center gap-3 bg-white rounded-2xl p-4 border border-beige-DEFAULT"
          >
            <div className="w-12 h-12 bg-forest-DEFAULT/10 rounded-xl flex items-center justify-center text-2xl">
              {activeGoalData?.icon}
            </div>
            <div>
              <h3 className="font-heading font-bold text-forest-DEFAULT">{activeGoalData?.name}</h3>
              <p className="text-sm text-gray-500">{activeGoalData?.desc} — {filteredProducts.length} products found</p>
            </div>
            <Link
              href={`/shop?goal=${activeGoal}`}
              className="ml-auto flex items-center gap-1.5 text-forest-DEFAULT font-semibold text-sm hover:gap-3 transition-all"
            >
              View All <ArrowRight size={14} />
            </Link>
          </motion.div>
        </AnimatePresence>

        {/* Products */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeGoal + "-products"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
                {filteredProducts.map((product, i) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-gray-400">
                <div className="text-4xl mb-2">🌱</div>
                <p>Products coming soon for this goal!</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
