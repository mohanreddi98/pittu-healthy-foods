"use client";

import { motion } from "framer-motion";
import { CERTIFICATIONS } from "@/lib/data";

export default function Certifications() {
  return (
    <section className="py-14 bg-cream-DEFAULT">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="text-gold-DEFAULT text-xs font-bold uppercase tracking-widest block mb-2">
            Quality Assured
          </span>
          <h2 className="font-heading font-bold text-3xl lg:text-4xl text-forest-DEFAULT">
            Certifications & Standards
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {CERTIFICATIONS.map((cert, i) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-white border border-beige-DEFAULT rounded-2xl p-4 text-center hover:shadow-lg transition-shadow duration-300 flex flex-col items-center gap-2"
            >
              <span className="text-3xl">{cert.icon}</span>
              <p className="font-semibold text-xs text-forest-DEFAULT leading-tight">{cert.name}</p>
              <p className="text-[10px] text-gray-400 leading-tight">{cert.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
