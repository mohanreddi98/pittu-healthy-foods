"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Tag } from "lucide-react";
import { BLOGS } from "@/lib/data";

export default function BlogSection() {
  return (
    <section className="py-20 bg-cream-DEFAULT">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold-DEFAULT text-xs font-bold uppercase tracking-widest block mb-2">
              Knowledge Hub
            </span>
            <h2 className="font-heading font-bold text-4xl lg:text-5xl text-forest-DEFAULT">
              Wellness Recipes & Insights
            </h2>
          </motion.div>
          <Link
            href="/blog"
            className="hidden sm:inline-flex items-center gap-1.5 text-forest-DEFAULT font-semibold text-sm hover:gap-3 transition-all"
          >
            View All Articles <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLOGS.map((blog, i) => (
            <motion.article
              key={blog.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl overflow-hidden shadow-[0_2px_16px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.1)] transition-all duration-400"
            >
              <Link href={`/blog/${blog.slug}`}>
                <div
                  className="h-44 flex items-center justify-center text-6xl"
                  style={{ backgroundColor: blog.bgColor }}
                >
                  <motion.span
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
                  >
                    {blog.image}
                  </motion.span>
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="flex items-center gap-1 text-[11px] font-semibold text-gold-DEFAULT bg-gold-DEFAULT/10 px-2 py-0.5 rounded-full">
                      <Tag size={9} />
                      {blog.category}
                    </span>
                    <span className="flex items-center gap-1 text-[11px] text-gray-400">
                      <Clock size={9} />
                      {blog.readTime}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-base text-gray-900 leading-tight mb-2 line-clamp-2 group-hover:text-forest-DEFAULT transition-colors">
                    {blog.title}
                  </h3>

                  <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">
                    {blog.excerpt}
                  </p>

                  <div className="flex items-center justify-between mt-4">
                    <span className="text-xs text-gray-400">{blog.date}</span>
                    <span className="text-xs font-semibold text-forest-DEFAULT flex items-center gap-1">
                      Read More <ArrowRight size={10} />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        <div className="text-center mt-8 sm:hidden">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-6 py-3 bg-forest-DEFAULT text-white font-semibold rounded-full text-sm"
          >
            View All Articles <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
