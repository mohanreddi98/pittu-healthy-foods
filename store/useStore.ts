import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  weight: string;
  quantity: number;
  image: string;
  category: string;
}

export interface WishlistItem {
  id: string;
  name: string;
  price: number;
  weight: string;
  image: string;
  category: string;
  rating: number;
}

interface StoreState {
  cart: CartItem[];
  wishlist: WishlistItem[];
  isCartOpen: boolean;
  searchQuery: string;

  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, qty: number) => void;
  clearCart: () => void;
  toggleCart: () => void;

  addToWishlist: (item: WishlistItem) => void;
  removeFromWishlist: (id: string) => void;
  isInWishlist: (id: string) => boolean;

  setSearchQuery: (q: string) => void;

  cartTotal: () => number;
  cartCount: () => number;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      isCartOpen: false,
      searchQuery: '',

      addToCart: (item) => {
        const existing = get().cart.find((i) => i.id === item.id);
        if (existing) {
          set((s) => ({
            cart: s.cart.map((i) =>
              i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
            ),
          }));
        } else {
          set((s) => ({ cart: [...s.cart, { ...item, quantity: 1 }] }));
        }
        set({ isCartOpen: true });
      },

      removeFromCart: (id) =>
        set((s) => ({ cart: s.cart.filter((i) => i.id !== id) })),

      updateQuantity: (id, qty) => {
        if (qty <= 0) {
          get().removeFromCart(id);
        } else {
          set((s) => ({
            cart: s.cart.map((i) => (i.id === id ? { ...i, quantity: qty } : i)),
          }));
        }
      },

      clearCart: () => set({ cart: [] }),
      toggleCart: () => set((s) => ({ isCartOpen: !s.isCartOpen })),

      addToWishlist: (item) => {
        if (!get().isInWishlist(item.id)) {
          set((s) => ({ wishlist: [...s.wishlist, item] }));
        }
      },

      removeFromWishlist: (id) =>
        set((s) => ({ wishlist: s.wishlist.filter((i) => i.id !== id) })),

      isInWishlist: (id) => get().wishlist.some((i) => i.id === id),

      setSearchQuery: (q) => set({ searchQuery: q }),

      cartTotal: () =>
        get().cart.reduce((sum, i) => sum + i.price * i.quantity, 0),

      cartCount: () =>
        get().cart.reduce((sum, i) => sum + i.quantity, 0),
    }),
    { name: 'pittu-store' }
  )
);
