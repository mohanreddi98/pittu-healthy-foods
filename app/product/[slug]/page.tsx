"use client";

import { use, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Star, Heart, ShoppingCart, ArrowLeft, Check, Minus, Plus,
  Shield, Truck, RefreshCw, Award, Leaf, ChevronDown
} from "lucide-react";
import { PRODUCTS } from "@/lib/data";
import { useStore } from "@/store/useStore";
import ProductCard from "@/components/shop/ProductCard";
import toast from "react-hot-toast";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export default function ProductPage({ params }: ProductPageProps) {
  const { slug } = use(params);
  const product = PRODUCTS.find((p) => p.slug === slug);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useStore();

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24">
        <div className="text-center">
          <div className="text-5xl mb-4">😔</div>
          <h2 className="font-heading font-bold text-2xl text-forest-DEFAULT">Product not found</h2>
          <Link href="/shop" className="mt-4 inline-block text-forest-DEFAULT underline">
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  const inWishlist = isInWishlist(product.id);
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
  const related = PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4);

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        weight: product.weight,
        quantity: 1,
        image: product.image,
        category: product.category,
      });
    }
    toast.success(`${qty}x ${product.name} added to cart! 🛍️`);
  };

  const faqs = [
    { q: "What is the shelf life of this product?", a: "This product has a shelf life of 12 months from the manufacturing date when stored in a cool, dry place." },
    { q: "Is this product certified organic?", a: "Yes! All Pittu's products are FSSAI certified and sourced from certified organic farms." },
    { q: "Can diabetics consume this product?", a: "This product is generally safe for diabetics. However, please consult your doctor for personalized advice." },
    { q: "How should I store this product?", a: "Store in an airtight container in a cool, dry place away from direct sunlight. Refrigerate after opening." },
  ];

  return (
    <div className="min-h-screen bg-cream-DEFAULT pt-20">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-beige-DEFAULT">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 text-xs text-gray-400">
          <Link href="/" className="hover:text-forest-DEFAULT transition-colors">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-forest-DEFAULT transition-colors">Shop</Link>
          <span>/</span>
          <span className="text-gray-700">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Link
          href="/shop"
          className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-forest-DEFAULT transition-colors mb-6"
        >
          <ArrowLeft size={14} /> Back to Shop
        </Link>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div
              className="relative rounded-3xl h-96 flex items-center justify-center overflow-hidden"
              style={{ backgroundColor: product.bgColor }}
            >
              {product.badge && (
                <div
                  className="absolute top-4 left-4 px-3 py-1.5 text-white text-xs font-bold rounded-full z-10"
                  style={{ backgroundColor: product.badgeColor || "#1F4D36" }}
                >
                  {product.badge}
                </div>
              )}
              {discount > 0 && (
                <div className="absolute top-4 right-4 w-14 h-14 bg-red-500 text-white text-sm font-bold rounded-full flex items-center justify-center">
                  -{discount}%
                </div>
              )}
              <motion.div
                className="text-[120px]"
                animate={{ y: [0, -15, 0], rotate: [-3, 3, -3] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              >
                {product.image}
              </motion.div>

              {/* Wishlist btn */}
              <button
                onClick={() => {
                  if (inWishlist) removeFromWishlist(product.id);
                  else addToWishlist({
                    id: product.id, name: product.name, price: product.price,
                    weight: product.weight, image: product.image,
                    category: product.category, rating: product.rating,
                  });
                }}
                className={`absolute bottom-4 right-4 w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-all ${inWishlist ? "bg-red-500 text-white" : "bg-white text-gray-400 hover:text-red-500"
                  }`}
              >
                <Heart size={18} fill={inWishlist ? "currentColor" : "none"} />
              </button>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3 mt-4">
              {[product.image, "📦", "🌱"].map((img, i) => (
                <div
                  key={i}
                  className={`w-16 h-16 rounded-xl flex items-center justify-center text-2xl cursor-pointer border-2 transition-all ${i === 0 ? "border-forest-DEFAULT bg-forest-DEFAULT/10" : "border-transparent bg-white hover:border-beige-DEFAULT"
                    }`}
                >
                  {img}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Product Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="text-xs font-bold text-gold-DEFAULT uppercase tracking-widest">
              {product.category}
            </span>
            <h1 className="font-heading font-bold text-3xl text-gray-900 mt-2 mb-1">
              {product.name}
            </h1>
            <p className="text-sm text-gray-400">{product.weight}</p>

            {/* Rating */}
            <div className="flex items-center gap-2 mt-3">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    size={16}
                    className={s <= Math.floor(product.rating) ? "fill-gold-DEFAULT text-gold-DEFAULT" : "text-gray-200 fill-gray-200"}
                  />
                ))}
              </div>
              <span className="font-semibold text-sm text-gray-800">{product.rating}</span>
              <span className="text-gray-400 text-sm">({product.reviews} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mt-4">
              <span className="font-heading font-bold text-4xl text-gray-900">₹{product.price}</span>
              {product.originalPrice > product.price && (
                <>
                  <span className="text-gray-400 text-xl line-through">₹{product.originalPrice}</span>
                  <span className="bg-green-100 text-green-700 text-sm font-bold px-2 py-0.5 rounded-full">
                    Save ₹{product.originalPrice - product.price}
                  </span>
                </>
              )}
            </div>

            {/* Benefits */}
            <div className="flex flex-wrap gap-2 mt-5">
              {product.benefits.map((b) => (
                <span key={b} className="flex items-center gap-1 text-xs px-3 py-1.5 bg-cream-DEFAULT text-forest-DEFAULT rounded-full font-medium">
                  <Check size={10} /> {b}
                </span>
              ))}
            </div>

            {/* Description */}
            <p className="text-gray-600 mt-4 text-sm leading-relaxed">
              {product.description}
            </p>

            {/* Quantity */}
            <div className="flex items-center gap-4 mt-6">
              <span className="text-sm font-medium text-gray-700">Quantity:</span>
              <div className="flex items-center gap-3 bg-cream-DEFAULT rounded-xl p-1">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm"
                >
                  <Minus size={14} />
                </button>
                <span className="w-8 text-center font-bold">{qty}</span>
                <button
                  onClick={() => setQty(qty + 1)}
                  className="w-8 h-8 bg-forest-DEFAULT rounded-lg flex items-center justify-center"
                >
                  <Plus size={14} className="text-white" />
                </button>
              </div>
            </div>

            {/* CTA */}
            <div className="flex gap-3 mt-6">
              <button
                onClick={handleAddToCart}
                className="flex-1 flex items-center justify-center gap-2 py-4 bg-forest-DEFAULT hover:bg-forest-light text-white font-bold rounded-2xl transition-all hover:shadow-[0_8px_30px_rgba(31,77,54,0.3)]"
              >
                <ShoppingCart size={18} />
                Add to Cart
              </button>
              <Link
                href="/checkout"
                className="flex-1 flex items-center justify-center py-4 bg-gold-DEFAULT hover:bg-gold-light text-white font-bold rounded-2xl transition-colors text-center"
              >
                Buy Now
              </Link>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3 mt-6">
              {[
                { icon: Truck, text: "Free Delivery", sub: "Above ₹599" },
                { icon: RefreshCw, text: "Easy Returns", sub: "7 days" },
                { icon: Shield, text: "FSSAI Safe", sub: "Certified" },
              ].map(({ icon: Icon, text, sub }) => (
                <div key={text} className="flex flex-col items-center text-center p-3 bg-cream-DEFAULT rounded-xl">
                  <Icon size={18} className="text-forest-DEFAULT mb-1" />
                  <span className="text-xs font-semibold text-gray-800">{text}</span>
                  <span className="text-[10px] text-gray-400">{sub}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-3xl overflow-hidden mb-12">
          <div className="flex border-b border-gray-100">
            {["description", "benefits", "faqs", "reviews"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-4 text-sm font-semibold capitalize transition-colors ${activeTab === tab
                  ? "text-forest-DEFAULT border-b-2 border-forest-DEFAULT bg-cream-DEFAULT/50"
                  : "text-gray-400 hover:text-gray-600"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="p-6 sm:p-8">
            {activeTab === "description" && (
              <div className="prose max-w-none">
                <p className="text-gray-600 leading-relaxed">{product.description}</p>
                <div className="mt-4 grid sm:grid-cols-2 gap-4">
                  <div className="bg-cream-DEFAULT rounded-xl p-4">
                    <h4 className="font-heading font-semibold text-forest-DEFAULT mb-2 flex items-center gap-2">
                      <Leaf size={16} /> Why Choose Pittu&apos;s?
                    </h4>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>✓ Sourced directly from organic farms</li>
                      <li>✓ No pesticides or chemicals</li>
                      <li>✓ Stone-ground / cold-pressed</li>
                      <li>✓ Eco-friendly packaging</li>
                    </ul>
                  </div>
                  <div className="bg-cream-DEFAULT rounded-xl p-4">
                    <h4 className="font-heading font-semibold text-forest-DEFAULT mb-2 flex items-center gap-2">
                      <Award size={16} /> Certifications
                    </h4>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>✓ FSSAI Certified</li>
                      <li>✓ 100% Organic</li>
                      <li>✓ Lab Tested</li>
                      <li>✓ Non-GMO</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
            {activeTab === "benefits" && (
              <div className="grid sm:grid-cols-2 gap-4">
                {product.benefits.map((b) => (
                  <div key={b} className="flex items-center gap-3 p-4 bg-cream-DEFAULT rounded-xl">
                    <div className="w-8 h-8 bg-forest-DEFAULT rounded-full flex items-center justify-center">
                      <Check size={14} className="text-white" />
                    </div>
                    <span className="font-medium text-gray-800">{b}</span>
                  </div>
                ))}
              </div>
            )}
            {activeTab === "faqs" && (
              <div className="space-y-3">
                {faqs.map((faq, i) => (
                  <div key={i} className="border border-beige-DEFAULT rounded-xl overflow-hidden">
                    <button
                      onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                      className="w-full flex items-center justify-between p-4 text-left"
                    >
                      <span className="font-semibold text-sm text-gray-800">{faq.q}</span>
                      <ChevronDown
                        size={16}
                        className={`text-gray-400 transition-transform flex-shrink-0 ml-2 ${expandedFaq === i ? "rotate-180" : ""}`}
                      />
                    </button>
                    {expandedFaq === i && (
                      <div className="px-4 pb-4 text-sm text-gray-600">{faq.a}</div>
                    )}
                  </div>
                ))}
              </div>
            )}
            {activeTab === "reviews" && (
              <div className="text-center py-8 text-gray-400">
                <div className="text-4xl mb-3">⭐</div>
                <p className="font-heading font-semibold text-xl text-gray-700">{product.rating} / 5</p>
                <p className="text-sm">Based on {product.reviews} reviews</p>
                <button className="mt-4 px-6 py-2.5 bg-forest-DEFAULT text-white text-sm font-semibold rounded-full">
                  Write a Review
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div>
            <h2 className="font-heading font-bold text-2xl text-forest-DEFAULT mb-6">
              You May Also Like
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
