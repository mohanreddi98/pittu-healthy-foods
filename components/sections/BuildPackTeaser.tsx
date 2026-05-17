"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";

const items = [
  { emoji: "🌾", label: "Millets", count: "8 types" },
  { emoji: "🫘", label: "Seeds", count: "12 types" },
  { emoji: "🌿", label: "Powders", count: "10 types" },
  { emoji: "🥜", label: "Snacks", count: "15 types" },
  { emoji: "💪", label: "Protein", count: "6 types" },
  { emoji: "🍯", label: "Sweeteners", count: "5 types" },
];

export default function BuildPackTeaser() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-cream-DEFAULT via-white to-cream-DEFAULT" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-gold-DEFAULT text-xs font-bold uppercase tracking-widest block mb-3">
              Personalize Your Nutrition
            </span>
            <h2 className="font-heading font-bold text-4xl lg:text-5xl text-forest-DEFAULT leading-tight">
              Build Your Own
              <span
                className="block"
                style={{
                  background: "linear-gradient(135deg, #C9A227, #E8BC2E)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Wellness Pack
              </span>
            </h2>
            <p className="text-gray-500 mt-4 text-base leading-relaxed max-w-md">
              Mix and match from 50+ premium products to create your perfect
              personalized nutrition bundle. Get it delivered fresh every month.
            </p>

            <div className="flex flex-col gap-3 mt-6">
              {[
                { step: "01", text: "Choose your products from 6 categories" },
                { step: "02", text: "Select quantity and frequency" },
                { step: "03", text: "Get it delivered to your door" },
              ].map((s) => (
                <div key={s.step} className="flex items-center gap-3">
                  <span className="w-7 h-7 bg-forest-DEFAULT text-white text-xs font-bold rounded-full flex items-center justify-center flex-shrink-0">
                    {s.step}
                  </span>
                  <span className="text-sm text-gray-600">{s.text}</span>
                </div>
              ))}
            </div>

            <Link
              href="/build-pack"
              className="inline-flex items-center gap-2 mt-8 px-8 py-4 bg-forest-DEFAULT hover:bg-forest-light text-white font-semibold rounded-full transition-all duration-300 hover:shadow-[0_10px_40px_rgba(31,77,54,0.3)] group"
            >
              Start Building Your Pack
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-12 lg:mt-0"
          >
            <div className="relative bg-forest-DEFAULT rounded-3xl p-8">
              {/* Pack builder visual */}
              <div className="text-center mb-6">
                <h3 className="font-heading font-bold text-white text-lg">Your Custom Pack</h3>
                <p className="text-white/60 text-sm">Select any 4 products</p>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {items.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    className="bg-white/10 hover:bg-gold-DEFAULT/20 border border-white/20 hover:border-gold-DEFAULT rounded-2xl p-4 text-center cursor-pointer transition-all group"
                  >
                    <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">
                      {item.emoji}
                    </div>
                    <p className="text-white text-xs font-semibold">{item.label}</p>
                    <p className="text-white/40 text-[10px]">{item.count}</p>
                  </motion.div>
                ))}
              </div>

              <div className="mt-6 bg-white/10 rounded-2xl p-4 flex items-center justify-between">
                <div>
                  <p className="text-white/60 text-xs">Custom Pack (4 products)</p>
                  <p className="text-white font-bold text-lg">Starting ₹799</p>
                </div>
                <Link
                  href="/build-pack"
                  className="flex items-center gap-1.5 bg-gold-DEFAULT text-white text-sm font-bold px-4 py-2 rounded-xl hover:bg-gold-light transition-colors"
                >
                  <Plus size={14} /> Build
                </Link>
              </div>

              {/* Decoration */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-gold-DEFAULT rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg">
                NEW
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
