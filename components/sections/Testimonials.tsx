"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";

export default function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-gold-DEFAULT text-xs font-bold uppercase tracking-widest block mb-2">
            Real Reviews
          </span>
          <h2 className="font-heading font-bold text-4xl lg:text-5xl text-forest-DEFAULT">
            What Our Customers Say
          </h2>
          <p className="text-gray-500 mt-3 max-w-lg mx-auto text-sm">
            Over 50,000 happy families trust Pittu&apos;s for their daily nutrition. Here&apos;s what they&apos;re saying.
          </p>
        </motion.div>

        {/* Testimonial cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-cream-DEFAULT rounded-2xl p-6 flex flex-col gap-4 border border-beige-DEFAULT hover:shadow-lg transition-shadow duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: t.rating }).map((_, s) => (
                  <Star key={s} size={14} className="fill-gold-DEFAULT text-gold-DEFAULT" />
                ))}
              </div>

              {/* Quote */}
              <div className="relative">
                <Quote size={20} className="text-forest-DEFAULT/20 absolute -top-1 -left-1" />
                <p className="text-gray-600 text-sm leading-relaxed pl-5 italic">
                  &ldquo;{t.text}&rdquo;
                </p>
              </div>

              {/* Product tag */}
              <div className="inline-flex items-center gap-1.5">
                <span className="text-xs bg-forest-DEFAULT/10 text-forest-DEFAULT font-medium px-2.5 py-1 rounded-full">
                  {t.product}
                </span>
                {t.verified && (
                  <span className="text-xs text-gold-DEFAULT font-medium">✓ Verified</span>
                )}
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 mt-auto pt-3 border-t border-beige-DEFAULT">
                <div className="w-10 h-10 bg-forest-DEFAULT/10 rounded-full flex items-center justify-center text-xl">
                  {t.avatar}
                </div>
                <div>
                  <p className="font-semibold text-sm text-gray-800">{t.name}</p>
                  <p className="text-xs text-gray-400">{t.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-8 mt-14 py-8 border-t border-beige-DEFAULT"
        >
          {[
            { value: "50K+", label: "Happy Customers" },
            { value: "4.9★", label: "Average Rating" },
            { value: "98%", label: "Repeat Buyers" },
            { value: "5K+", label: "Verified Reviews" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-heading font-bold text-2xl text-forest-DEFAULT">{stat.value}</p>
              <p className="text-gray-400 text-xs mt-0.5">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
