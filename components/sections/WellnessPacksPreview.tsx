"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check, Package } from "lucide-react";
import { SUBSCRIPTION_PLANS } from "@/lib/data";

export default function WellnessPacksPreview() {
  return (
    <section className="py-20 bg-forest-DEFAULT relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-gold-DEFAULT/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-60 h-60 bg-white/3 rounded-full blur-3xl" />
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle, #F8F5EE 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-gold-DEFAULT text-xs font-bold uppercase tracking-widest block mb-2">
            Monthly Wellness Delivery
          </span>
          <h2 className="font-heading font-bold text-4xl lg:text-5xl text-white">
            Subscription Boxes
          </h2>
          <p className="text-white/60 mt-3 max-w-lg mx-auto">
            Get your monthly dose of wellness delivered. Curated packs for every health goal. Pause or cancel anytime.
          </p>
        </motion.div>

        {/* Plans */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SUBSCRIPTION_PLANS.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className={`relative bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all duration-300 ${i === 0 ? "ring-2 ring-gold-DEFAULT" : ""
                }`}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold-DEFAULT text-white text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap">
                  {plan.badge}
                </div>
              )}

              <div className="text-3xl mb-4">{plan.icon}</div>
              <h3 className="font-heading font-bold text-white text-lg leading-tight mb-2">
                {plan.name}
              </h3>
              <p className="text-white/50 text-sm mb-4">{plan.description}</p>

              <div className="flex items-baseline gap-2 mb-4">
                <span className="font-heading font-bold text-2xl text-white">₹{plan.price}</span>
                <span className="text-white/40 text-sm line-through">₹{plan.originalPrice}</span>
                <span className="text-gold-DEFAULT text-xs font-bold bg-gold-DEFAULT/10 px-2 py-0.5 rounded-full">
                  {plan.savings}
                </span>
              </div>

              <ul className="space-y-2 mb-6">
                {plan.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs text-white/70">
                    <Check size={12} className="text-gold-DEFAULT flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              <Link
                href="/wellness-packs"
                className="flex items-center justify-center gap-2 w-full py-2.5 bg-gold-DEFAULT/20 hover:bg-gold-DEFAULT text-gold-DEFAULT hover:text-white text-sm font-semibold rounded-xl transition-all duration-300 border border-gold-DEFAULT/40"
              >
                <Package size={14} />
                Subscribe Monthly
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-6 mt-12"
        >
          {[
            { icon: "🔄", text: "Pause anytime" },
            { icon: "✏️", text: "Customize every box" },
            { icon: "🚚", text: "Free delivery included" },
            { icon: "💯", text: "100% satisfaction" },
          ].map((f) => (
            <div key={f.text} className="flex items-center gap-2 text-white/60 text-sm">
              <span>{f.icon}</span>
              <span>{f.text}</span>
            </div>
          ))}
        </motion.div>

        <div className="text-center mt-8">
          <Link
            href="/wellness-packs"
            className="inline-flex items-center gap-2 text-gold-DEFAULT font-semibold hover:gap-4 transition-all"
          >
            View all subscription plans <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
