"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingCart, Plus, Minus, Trash2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useStore } from "@/store/useStore";

export default function CartDrawer() {
  const { cart, isCartOpen, toggleCart, updateQuantity, removeFromCart, cartTotal, cartCount } = useStore();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleCart}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[80]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-sm bg-white z-[90] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <ShoppingCart size={20} className="text-forest-DEFAULT" />
                <h2 className="font-heading font-bold text-lg text-gray-900">
                  Your Cart ({cartCount()})
                </h2>
              </div>
              <button
                onClick={toggleCart}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-64 text-center">
                  <div className="text-5xl mb-4">🛍️</div>
                  <h3 className="font-heading font-semibold text-lg text-gray-700">Your cart is empty</h3>
                  <p className="text-sm text-gray-400 mt-1">Add some healthy goodness!</p>
                  <Link
                    href="/shop"
                    onClick={toggleCart}
                    className="mt-4 px-6 py-2.5 bg-forest-DEFAULT text-white text-sm font-medium rounded-full hover:bg-forest-light transition-colors"
                  >
                    Shop Now
                  </Link>
                </div>
              ) : (
                cart.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="flex items-center gap-3 bg-cream-DEFAULT rounded-2xl p-3"
                  >
                    <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center text-2xl shadow-sm flex-shrink-0">
                      {item.image}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm text-gray-800 line-clamp-1">{item.name}</h4>
                      <p className="text-xs text-gray-400">{item.weight}</p>
                      <p className="font-bold text-sm text-forest-DEFAULT mt-1">₹{item.price}</p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-400 hover:text-red-600 transition-colors"
                      >
                        <Trash2 size={13} />
                      </button>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-gray-50"
                        >
                          <Minus size={10} />
                        </button>
                        <span className="w-6 text-center text-sm font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-6 h-6 bg-forest-DEFAULT rounded-full flex items-center justify-center shadow-sm"
                        >
                          <Plus size={10} className="text-white" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-4 border-t border-gray-100 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-bold text-lg text-gray-900">₹{cartTotal()}</span>
                </div>
                {cartTotal() < 599 && (
                  <div className="bg-gold-light/20 border border-gold-DEFAULT/30 rounded-xl p-2.5 text-xs text-center text-gray-700">
                    Add ₹{599 - cartTotal()} more for <span className="font-semibold text-forest-DEFAULT">FREE delivery!</span>
                  </div>
                )}
                <Link
                  href="/checkout"
                  onClick={toggleCart}
                  className="flex items-center justify-center gap-2 w-full py-3.5 bg-forest-DEFAULT text-white font-semibold rounded-2xl hover:bg-forest-light transition-colors"
                >
                  Proceed to Checkout
                  <ArrowRight size={16} />
                </Link>
                <Link
                  href="/cart"
                  onClick={toggleCart}
                  className="flex items-center justify-center w-full py-2.5 border border-forest-DEFAULT text-forest-DEFAULT font-medium text-sm rounded-2xl hover:bg-cream-DEFAULT transition-colors"
                >
                  View Full Cart
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
