"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Leaf, Award } from "lucide-react";

const floatingItems = [
  { emoji: "🌾", label: "Foxtail Millet", x: "10%", y: "20%", delay: 0, size: "text-4xl" },
  { emoji: "🫘", label: "Chia Seeds", x: "80%", y: "15%", delay: 0.8, size: "text-3xl" },
  { emoji: "🌿", label: "Moringa", x: "85%", y: "65%", delay: 1.6, size: "text-4xl" },
  { emoji: "🍯", label: "Raw Honey", x: "8%", y: "70%", delay: 2.4, size: "text-3xl" },
  { emoji: "🥜", label: "Trail Mix", x: "50%", y: "10%", delay: 1.2, size: "text-2xl" },
  { emoji: "🌟", label: "Quinoa", x: "20%", y: "85%", delay: 2, size: "text-2xl" },
];

const stats = [
  { value: "50K+", label: "Happy Customers", icon: "😊" },
  { value: "100%", label: "Organic Certified", icon: "🌱" },
  { value: "200+", label: "Premium Products", icon: "📦" },
  { value: "4.9★", label: "Average Rating", icon: "⭐" },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-forest-DEFAULT">
      {/* Background gradient layers */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-forest-dark via-forest-DEFAULT to-forest-light" />
        <div className="absolute top-0 left-0 w-96 h-96 bg-gold-DEFAULT/10 rounded-full blur-3xl animate-blob" />
        <div className="absolute bottom-20 right-0 w-80 h-80 bg-cream-DEFAULT/5 rounded-full blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-forest-light/20 rounded-full blur-3xl animate-blob animation-delay-4000" />
        {/* Subtle pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle, #F8F5EE 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* Floating food items */}
      {floatingItems.map((item, i) => (
        <motion.div
          key={i}
          className="absolute hidden lg:flex flex-col items-center gap-1 cursor-default"
          style={{ left: item.x, top: item.y }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: item.delay + 1, duration: 0.6, type: "spring" }}
        >
          <motion.div
            className={`${item.size} filter drop-shadow-2xl`}
            animate={{
              y: [0, -12, 0],
              rotate: [-2, 2, -2],
            }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: item.delay,
            }}
          >
            {item.emoji}
          </motion.div>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: item.delay + 1.5 }}
            className="text-white/60 text-xs font-medium bg-white/10 px-2 py-0.5 rounded-full backdrop-blur-sm"
          >
            {item.label}
          </motion.span>
        </motion.div>
      ))}

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="max-w-3xl mx-auto text-center">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6"
          >
            <Leaf size={14} className="text-gold-DEFAULT" />
            <span className="text-white/80 text-xs font-semibold uppercase tracking-wider">
              India&apos;s Premium Wellness Brand
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight"
          >
            <span className="block">Pure Food.</span>
            <span
              className="block"
              style={{
                background: "linear-gradient(135deg, #C9A227, #E8BC2E, #F5D060)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Honest Living.
            </span>
          </motion.h1>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-white/70 text-lg mt-5 max-w-xl mx-auto leading-relaxed"
          >
            Discover nature&apos;s finest superfoods, organic millets, and wellness packs.
            Sourced directly from Indian farms. No preservatives. Just pure nutrition.
          </motion.p>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-3 mt-5"
          >
            {[
              { icon: ShieldCheck, text: "FSSAI Certified" },
              { icon: Leaf, text: "100% Organic" },
              { icon: Award, text: "Lab Tested" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-1.5 bg-white/10 rounded-full px-3 py-1">
                <Icon size={12} className="text-gold-DEFAULT" />
                <span className="text-white/70 text-xs font-medium">{text}</span>
              </div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8"
          >
            <Link
              href="/shop"
              className="group flex items-center gap-2 px-8 py-4 bg-gold-DEFAULT hover:bg-gold-light text-white font-semibold rounded-full transition-all duration-300 hover:shadow-[0_10px_40px_rgba(201,162,39,0.4)] text-sm"
            >
              Shop Now
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/wellness-packs"
              className="flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-full transition-all duration-300 border border-white/20 text-sm backdrop-blur-sm"
            >
              Explore Wellness Packs
            </Link>
          </motion.div>
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-3xl mx-auto"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9 + i * 0.1 }}
              className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 text-center"
            >
              <div className="text-2xl mb-1">{stat.icon}</div>
              <div className="font-heading font-bold text-xl text-white">{stat.value}</div>
              <div className="text-white/60 text-xs mt-0.5">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="flex flex-col items-center mt-10"
        >
          <span className="text-white/40 text-xs mb-2">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-5 h-8 border-2 border-white/20 rounded-full flex items-start justify-center pt-1"
          >
            <div className="w-1 h-2 bg-white/40 rounded-full" />
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" className="w-full h-12 fill-cream-DEFAULT">
          <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" />
        </svg>
      </div>
    </section>
  );
}
