import React, { createContext, useContext, useEffect, useState } from "react";
import type { Product } from "@/types/database";
import { toast } from "sonner";

interface CartItemWithProduct {
  id: string;
  product_id: string;
  quantity: number;
  product: Product;
}

interface CartContextType {
  items: CartItemWithProduct[];
  loading: boolean;
  itemCount: number;
  subtotal: number;
  addToCart: (productId: string, quantity?: number) => Promise<void>;
  updateQuantity: (productId: string, quantity: number) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  clearCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItemWithProduct[]>([]);
  const [loading, setLoading] = useState(true);

  const API = import.meta.env.VITE_API_URL;

  // Derived values
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

  // ✅ FETCH CART
  const fetchCart = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");
      if (!token) {
        setItems([]);
        return;
      }

      const res = await fetch(`${API}/api/cart`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (data.success) {
        setItems(data.items || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // ✅ ADD TO CART
  const addToCart = async (productId: string, quantity: number = 1) => {
    try {
      const token = localStorage.getItem("token");

      await fetch(`${API}/api/cart/add`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          product_id: productId,
          quantity,
        }),
      });

      toast.success("Added to cart");
      fetchCart();
    } catch (err) {
      toast.error("Failed to add to cart");
    }
  };

  // 🟡 TEMP (next step we wire APIs)
  const updateQuantity = async (productId: string, quantity: number) => {
  const token = localStorage.getItem("token");
  if (!token) return;

  if (quantity <= 0) {
    await removeFromCart(productId);
    return;
  }

  await fetch(`${import.meta.env.VITE_API_URL}/api/cart/update`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ product_id: productId, quantity }),
  });
  toast("Quantity updated");
  fetchCart();
};


  const removeFromCart = async (productId: string) => {
  const token = localStorage.getItem("token");
  if (!token) return;

  await fetch(`${import.meta.env.VITE_API_URL}/api/cart/remove`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ product_id: productId }),
  });
  toast("Remove next");
  fetchCart();
};


  const clearCart = async () => {
    setItems([]);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        loading,
        itemCount,
        subtotal,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
};
