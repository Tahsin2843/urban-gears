
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

export type CartItem = {
  slug: string;
  name: string;
  price: number;
  image: string;
  color: string;
  qty: number;
};

type CartContextType = {
  items: CartItem[];
  count: number;
  subtotal: number;
  add: (item: Omit<CartItem, "qty">, qty?: number) => void;
  setQty: (slug: string, color: string, qty: number) => void;
  remove: (slug: string, color: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextType | null>(null);

const KEY = "urban-gears-cart";
const MAX_QTY = 10;

const clampQty = (qty: number) => {
  if (!Number.isFinite(qty)) return 1;

  return Math.max(1, Math.min(MAX_QTY, Math.floor(qty)));
};

// Validate saved cart items
function isValidCartItem(item: unknown): item is CartItem {
  if (!item || typeof item !== "object") return false;

  const value = item as Record<string, unknown>;

  return (
    typeof value.slug === "string" &&
    typeof value.name === "string" &&
    typeof value.price === "number" &&
    Number.isFinite(value.price) &&
    value.price >= 0 &&
    typeof value.image === "string" &&
    typeof value.qty === "number" &&
    Number.isFinite(value.qty)
  );
}

export function CartProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);

  // Load cart from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);

      if (raw) {
        const savedItems: unknown = JSON.parse(raw);

        if (Array.isArray(savedItems)) {
          const validItems = savedItems
            .filter(isValidCartItem)
            .map((item) => ({
              ...item,
              color:
                typeof item.color === "string"
                  ? item.color
                  : "Unknown",
              qty: clampQty(item.qty),
            }));

          setItems(validItems);
        }
      }
    } catch (error) {
      console.error("Failed to load cart:", error);
    }

    setReady(true);
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    if (!ready) return;

    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch (error) {
      console.error("Failed to save cart:", error);
    }
  }, [items, ready]);

  // Add item to cart
  const add: CartContextType["add"] = (item, qty = 1) => {
    const safeQty = clampQty(qty);

    setItems((prev) => {
      const found = prev.find(
        (i) => i.slug === item.slug && i.color === item.color
      );

      if (found) {
        return prev.map((i) =>
          i.slug === item.slug && i.color === item.color
            ? { ...i, qty: clampQty(i.qty + safeQty) }
            : i
        );
      }

      return [...prev, { ...item, qty: safeQty }];
    });
  };

  // Update quantity
  const setQty: CartContextType["setQty"] = (
    slug,
    color,
    qty
  ) => {
    setItems((prev) =>
      prev.map((item) =>
        item.slug === slug && item.color === color
          ? { ...item, qty: clampQty(qty) }
          : item
      )
    );
  };

  // Remove item
  const remove: CartContextType["remove"] = (slug, color) => {
    setItems((prev) =>
      prev.filter(
        (item) => !(item.slug === slug && item.color === color)
      )
    );
  };

  // Clear cart
  const clear = () => setItems([]);

  // Cart calculations
  const count = items.reduce((total, item) => total + item.qty, 0);

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        count,
        subtotal,
        add,
        setQty,
        remove,
        clear,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}
