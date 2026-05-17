"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, SlidersHorizontal, X, ChevronDown, Grid, List } from "lucide-react";
import { PRODUCTS, CATEGORIES, HEALTH_GOALS } from "@/lib/data";
import ProductCard from "@/components/shop/ProductCard";

const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
  { value: "new", label: "Newest" },
];

export default function ShopPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedGoal, setSelectedGoal] = useState("all");
  const [sort, setSort] = useState("featured");
  const [showFilters, setShowFilters] = useState(false);
  const [maxPrice, setMaxPrice] = useState(1000);
  const [view, setView] = useState<"grid" | "list">("grid");

  const filtered = useMemo(() => {
    let result = [...PRODUCTS];

    if (search) {
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.category.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (selectedCategory !== "all") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    if (selectedGoal !== "all") {
      result = result.filter((p) => p.healthGoals.includes(selectedGoal));
    }

    result = result.filter((p) => p.price <= maxPrice);

    if (sort === "price-asc") result.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") result.sort((a, b) => b.price - a.price);
    else if (sort === "rating") result.sort((a, b) => b.rating - a.rating);
    else if (sort === "featured") result = result.filter((p) => p.featured).concat(result.filter((p) => !p.featured));

    return result;
  }, [search, selectedCategory, selectedGoal, sort, maxPrice]);

  return (
    <div className="min-h-screen bg-cream-DEFAULT pt-24">
      {/* Page header */}
      <div className="bg-forest-DEFAULT text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-heading font-bold text-4xl mb-2">Shop All Products</h1>
            <p className="text-white/60">
              {filtered.length} premium organic products available
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Toolbar */}
        <div className="flex flex-wrap gap-3 items-center mb-6">
          {/* Search */}
          <div className="flex items-center gap-2 bg-white rounded-xl px-4 py-2.5 flex-1 min-w-[200px] border border-beige-DEFAULT shadow-sm">
            <Search size={16} className="text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 text-sm outline-none bg-transparent text-gray-700 placeholder:text-gray-400"
            />
            {search && (
              <button onClick={() => setSearch("")}>
                <X size={14} className="text-gray-400" />
              </button>
            )}
          </div>

          {/* Filter toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border transition-all ${
              showFilters
                ? "bg-forest-DEFAULT text-white border-forest-DEFAULT"
                : "bg-white text-gray-700 border-beige-DEFAULT"
            }`}
          >
            <SlidersHorizontal size={15} />
            Filters
          </button>

          {/* Sort */}
          <div className="relative">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="appearance-none bg-white border border-beige-DEFAULT rounded-xl px-4 py-2.5 text-sm text-gray-700 pr-8 outline-none cursor-pointer"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>

          {/* View toggle */}
          <div className="flex bg-white border border-beige-DEFAULT rounded-xl overflow-hidden">
            <button
              onClick={() => setView("grid")}
              className={`p-2.5 ${view === "grid" ? "bg-forest-DEFAULT text-white" : "text-gray-400"}`}
            >
              <Grid size={15} />
            </button>
            <button
              onClick={() => setView("list")}
              className={`p-2.5 ${view === "list" ? "bg-forest-DEFAULT text-white" : "text-gray-400"}`}
            >
              <List size={15} />
            </button>
          </div>
        </div>

        {/* Filter panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-white rounded-2xl p-6 mb-6 border border-beige-DEFAULT overflow-hidden"
            >
              <div className="grid sm:grid-cols-3 gap-6">
                {/* Categories */}
                <div>
                  <h4 className="font-heading font-semibold text-sm text-forest-DEFAULT mb-3">Category</h4>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setSelectedCategory("all")}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                        selectedCategory === "all"
                          ? "bg-forest-DEFAULT text-white"
                          : "bg-cream-DEFAULT text-gray-600 hover:bg-beige-DEFAULT"
                      }`}
                    >
                      All
                    </button>
                    {CATEGORIES.slice(0, 8).map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                          selectedCategory === cat.id
                            ? "bg-forest-DEFAULT text-white"
                            : "bg-cream-DEFAULT text-gray-600 hover:bg-beige-DEFAULT"
                        }`}
                      >
                        {cat.icon} {cat.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Health Goals */}
                <div>
                  <h4 className="font-heading font-semibold text-sm text-forest-DEFAULT mb-3">Health Goal</h4>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setSelectedGoal("all")}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                        selectedGoal === "all"
                          ? "bg-forest-DEFAULT text-white"
                          : "bg-cream-DEFAULT text-gray-600 hover:bg-beige-DEFAULT"
                      }`}
                    >
                      All Goals
                    </button>
                    {HEALTH_GOALS.map((g) => (
                      <button
                        key={g.id}
                        onClick={() => setSelectedGoal(g.id)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                          selectedGoal === g.id
                            ? "bg-forest-DEFAULT text-white"
                            : "bg-cream-DEFAULT text-gray-600 hover:bg-beige-DEFAULT"
                        }`}
                      >
                        {g.icon} {g.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price range */}
                <div>
                  <h4 className="font-heading font-semibold text-sm text-forest-DEFAULT mb-3">
                    Max Price: ₹{maxPrice}
                  </h4>
                  <input
                    type="range"
                    min={100}
                    max={1500}
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-400 mt-1">
                    <span>₹100</span>
                    <span>₹1500</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Active filters */}
        {(selectedCategory !== "all" || selectedGoal !== "all" || search) && (
          <div className="flex flex-wrap gap-2 mb-5">
            {selectedCategory !== "all" && (
              <span className="flex items-center gap-1.5 px-3 py-1 bg-forest-DEFAULT text-white text-xs rounded-full">
                {CATEGORIES.find((c) => c.id === selectedCategory)?.name}
                <button onClick={() => setSelectedCategory("all")}>
                  <X size={11} />
                </button>
              </span>
            )}
            {selectedGoal !== "all" && (
              <span className="flex items-center gap-1.5 px-3 py-1 bg-forest-DEFAULT text-white text-xs rounded-full">
                {HEALTH_GOALS.find((g) => g.id === selectedGoal)?.name}
                <button onClick={() => setSelectedGoal("all")}>
                  <X size={11} />
                </button>
              </span>
            )}
            {search && (
              <span className="flex items-center gap-1.5 px-3 py-1 bg-forest-DEFAULT text-white text-xs rounded-full">
                &ldquo;{search}&rdquo;
                <button onClick={() => setSearch("")}>
                  <X size={11} />
                </button>
              </span>
            )}
            <button
              onClick={() => {
                setSelectedCategory("all");
                setSelectedGoal("all");
                setSearch("");
                setMaxPrice(1000);
              }}
              className="text-xs text-red-500 hover:text-red-700 font-medium"
            >
              Clear all
            </button>
          </div>
        )}

        {/* Products grid */}
        <AnimatePresence mode="wait">
          {filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="font-heading font-semibold text-xl text-gray-700">No products found</h3>
              <p className="text-gray-400 mt-2">Try adjusting your filters</p>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={`grid gap-5 ${
                view === "grid"
                  ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"
                  : "grid-cols-1 sm:grid-cols-2"
              }`}
            >
              {filtered.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
