import { useState, useCallback } from "react";

export function useCart() {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = useCallback((item) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i  // ✅ quantity
        );
      }
      return [...prev, { ...item, quantity: 1 }];  // ✅ quantity
    });
  }, []);

  const updateQuantity = useCallback((id, delta) => {
    setCartItems((prev) =>
      prev
        .map((i) => i.id === id ? { ...i, quantity: i.quantity + delta } : i)  // ✅ quantity
        .filter((i) => i.quantity > 0)  // ✅ quantity
    );
  }, []);

  const removeItem = useCallback((id) => {
    setCartItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const clearCart = useCallback(() => setCartItems([]), []);

  const cartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);  // ✅ quantity
  const total = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);  // ✅ quantity

  return { cartItems, addToCart, updateQuantity, removeItem, clearCart, cartCount, total };
}