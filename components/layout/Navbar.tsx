"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ShoppingCart, Heart, Search, Menu, X, ChevronDown } from "lucide-react";
import { useStore } from "@/store/useStore";

const navLinks = [
  { label: "Shop", href: "/shop", hasDropdown: true },
  { label: "Wellness Packs", href: "/wellness-packs" },
  { label: "Categories", href: "/categories" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

const shopDropdown = [
  { label: "All Products", href: "/shop", icon: "🛍️" },
  { label: "Superfoods", href: "/shop?category=superfoods", icon: "🌟" },
  { label: "Millets", href: "/shop?category=millets", icon: "🌾" },
  { label: "Seeds", href: "/shop?category=seeds", icon: "🫘" },
  { label: "Herbal Powders", href: "/shop?category=herbal", icon: "🌿" },
  { label: "Protein Foods", href: "/shop?category=protein", icon: "💪" },
  { label: "Natural Sweeteners", href: "/shop?category=sweeteners", icon: "🍯" },
  { label: "Healthy Snacks", href: "/shop?category=snacks", icon: "🥜" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchVal, setSearchVal] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { cartCount, toggleCart, wishlist } = useStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
            ? "bg-white/90 backdrop-blur-2xl shadow-sm border-b border-white/20"
            : "bg-transparent backdrop-blur-sm"
          }`}
      >
        {/* Top banner */}
        <div className="bg-forest-DEFAULT text-cream-DEFAULT text-xs font-medium text-center py-2 px-4">
          🌿 Free delivery on orders above ₹599 | Use code <span className="font-bold text-gold-DEFAULT">PURE10</span> for 10% off your first order
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-full overflow-hidden flex-shrink-0 group-hover:scale-110 transition-transform shadow-sm">
                <Image
                  src="/logo-pittu.jpg"
                  alt="Pittu's Healthy Foods"
                  width={36}
                  height={36}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="font-heading font-bold text-lg text-forest-DEFAULT leading-tight block">
                  Pittu&apos;s
                </span>
                <span className="text-xs text-gold-DEFAULT font-medium tracking-widest uppercase leading-tight block -mt-0.5">
                  Healthy Foods
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <div key={link.label} className="relative">
                  {link.hasDropdown ? (
                    <button
                      onMouseEnter={() => setDropdownOpen(true)}
                      onMouseLeave={() => setDropdownOpen(false)}
                      className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-forest-DEFAULT transition-colors group"
                    >
                      {link.label}
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`}
                      />
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-forest-DEFAULT transition-all duration-300 group-hover:w-full" />
                    </button>
                  ) : (
                    <Link
                      href={link.href}
                      className="relative text-sm font-medium text-gray-700 hover:text-forest-DEFAULT transition-colors group"
                    >
                      {link.label}
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-forest-DEFAULT transition-all duration-300 group-hover:w-full" />
                    </Link>
                  )}

                  {/* Dropdown */}
                  {link.hasDropdown && (
                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          transition={{ duration: 0.2 }}
                          onMouseEnter={() => setDropdownOpen(true)}
                          onMouseLeave={() => setDropdownOpen(false)}
                          className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-64 bg-white rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.12)] border border-gray-100 overflow-hidden"
                        >
                          <div className="p-2">
                            {shopDropdown.map((item) => (
                              <Link
                                key={item.href}
                                href={item.href}
                                className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-cream-DEFAULT transition-colors group"
                              >
                                <span className="text-lg">{item.icon}</span>
                                <span className="text-sm font-medium text-gray-700 group-hover:text-forest-DEFAULT transition-colors">
                                  {item.label}
                                </span>
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </div>

            {/* Right icons */}
            <div className="flex items-center gap-2">
              {/* Search */}
              <button
                onClick={() => setSearchOpen(true)}
                className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-cream-DEFAULT transition-colors"
              >
                <Search size={18} className="text-gray-700" />
              </button>

              {/* Wishlist */}
              <Link
                href="/wishlist"
                className="relative w-9 h-9 flex items-center justify-center rounded-full hover:bg-cream-DEFAULT transition-colors"
              >
                <Heart size={18} className="text-gray-700" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <button
                onClick={toggleCart}
                className="relative w-9 h-9 flex items-center justify-center rounded-full hover:bg-cream-DEFAULT transition-colors"
              >
                <ShoppingCart size={18} className="text-gray-700" />
                {cartCount() > 0 && (
                  <motion.span
                    key={cartCount()}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-forest-DEFAULT text-white text-[9px] font-bold rounded-full flex items-center justify-center"
                  >
                    {cartCount()}
                  </motion.span>
                )}
              </button>

              {/* Mobile menu */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="lg:hidden w-9 h-9 flex items-center justify-center rounded-full hover:bg-cream-DEFAULT transition-colors"
              >
                {menuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
            >
              <div className="px-4 py-4 space-y-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center px-4 py-3 rounded-xl hover:bg-cream-DEFAULT text-sm font-medium text-gray-700 hover:text-forest-DEFAULT transition-all"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/contact"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center px-4 py-3 rounded-xl hover:bg-cream-DEFAULT text-sm font-medium text-gray-700 hover:text-forest-DEFAULT transition-all"
                >
                  Contact
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm flex items-start justify-center pt-24 px-4"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="flex items-center gap-3 p-4 border-b border-gray-100">
                <Search size={20} className="text-forest-DEFAULT" />
                <input
                  autoFocus
                  type="text"
                  placeholder="Search for millets, superfoods, wellness packs..."
                  value={searchVal}
                  onChange={(e) => setSearchVal(e.target.value)}
                  className="flex-1 text-base outline-none font-body text-gray-800 placeholder:text-gray-400"
                />
                <button onClick={() => setSearchOpen(false)} className="p-1">
                  <X size={18} className="text-gray-400" />
                </button>
              </div>
              <div className="p-4">
                <p className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-3">Popular Searches</p>
                <div className="flex flex-wrap gap-2">
                  {["Foxtail Millet", "Chia Seeds", "Moringa", "Honey", "Protein Mix", "Quinoa"].map((t) => (
                    <Link
                      key={t}
                      href={`/shop?search=${t}`}
                      onClick={() => setSearchOpen(false)}
                      className="px-3 py-1.5 bg-cream-DEFAULT text-forest-DEFAULT text-sm rounded-full hover:bg-beige-DEFAULT transition-colors font-medium"
                    >
                      {t}
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
