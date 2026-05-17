"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Bot, Check, ArrowRight, Sparkles } from "lucide-react";

const goals = [
  { icon: "⚖️", label: "Weight Loss" },
  { icon: "💪", label: "Muscle Gain" },
  { icon: "🛡️", label: "Immunity" },
  { icon: "🦠", label: "Gut Health" },
  { icon: "❤️", label: "Heart Health" },
  { icon: "✨", label: "Skin & Hair" },
];

const matches = [
  { emoji: "🌾", name: "Foxtail Millet", reason: "Low GI, great for weight management" },
  { emoji: "🌿", name: "Moringa Powder", reason: "92 nutrients, energy & immunity boost" },
  { emoji: "🫘", name: "Chia Seeds", reason: "Omega-3 rich, supports heart & skin" },
];

export default function AIRecommendTeaser() {
  return (
    <section className="py-20 bg-cream-DEFAULT relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-gold-DEFAULT/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-forest-DEFAULT/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 bg-forest-DEFAULT/10 rounded-full px-3 py-1.5 mb-4">
              <Sparkles size={14} className="text-forest-DEFAULT" />
              <span className="text-xs font-bold text-forest-DEFAULT uppercase tracking-wider">AI-Powered</span>
            </div>
            <h2 className="font-heading font-bold text-4xl lg:text-5xl text-forest-DEFAULT leading-tight">
              Get Personalized
              <span
                className="block"
                style={{
                  background: "linear-gradient(135deg, #C9A227, #E8BC2E)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Food Recommendations
              </span>
            </h2>
            <p className="text-gray-500 mt-4 text-base leading-relaxed max-w-md">
              Tell us your health goals and our AI engine matches the best Pittu&apos;s products to your unique nutritional needs. No guesswork.
            </p>

            <div className="flex flex-wrap gap-2 mt-6">
              {goals.map((g) => (
                <span
                  key={g.label}
                  className="flex items-center gap-1.5 bg-white border border-beige-DEFAULT text-forest-DEFAULT text-xs font-medium px-3 py-1.5 rounded-full"
                >
                  {g.icon} {g.label}
                </span>
              ))}
            </div>

            <Link
              href="/ai-recommend"
              className="inline-flex items-center gap-2 mt-8 px-8 py-4 bg-gold-DEFAULT hover:bg-gold-light text-white font-semibold rounded-full transition-all duration-300 hover:shadow-gold group text-sm"
            >
              <Bot size={16} />
              Try AI Recommendations
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          {/* Right – mock UI */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-12 lg:mt-0"
          >
            <div className="bg-white rounded-3xl p-6 shadow-premium border border-beige-DEFAULT">
              {/* Chat header */}
              <div className="flex items-center gap-3 pb-4 border-b border-beige-DEFAULT">
                <div className="w-10 h-10 bg-forest-DEFAULT rounded-full flex items-center justify-center">
                  <Bot size={20} className="text-white" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-gray-800">Pittu&apos;s Nutrition AI</p>
                  <p className="text-xs text-green-500 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full inline-block" />
                    Online
                  </p>
                </div>
              </div>

              {/* Mock message */}
              <div className="py-4 space-y-3">
                <div className="bg-cream-DEFAULT rounded-2xl rounded-tl-sm p-3 text-sm text-gray-700 max-w-xs">
                  Based on your goal of <strong className="text-forest-DEFAULT">Weight Loss + Gut Health</strong>, here are your top matches:
                </div>

                <div className="space-y-2 mt-2">
                  {matches.map((m) => (
                    <div
                      key={m.name}
                      className="flex items-center gap-3 bg-forest-DEFAULT/5 border border-forest-DEFAULT/10 rounded-xl p-3"
                    >
                      <span className="text-2xl">{m.emoji}</span>
                      <div className="flex-1">
                        <p className="font-semibold text-xs text-forest-DEFAULT">{m.name}</p>
                        <p className="text-[11px] text-gray-400 mt-0.5">{m.reason}</p>
                      </div>
                      <Check size={14} className="text-gold-DEFAULT flex-shrink-0" />
                    </div>
                  ))}
                </div>
              </div>

              <Link
                href="/ai-recommend"
                className="flex items-center justify-center gap-2 w-full py-3 bg-forest-DEFAULT text-white text-sm font-semibold rounded-xl hover:bg-forest-light transition-colors"
              >
                Get My Recommendations <ArrowRight size={14} />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
