import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CART_STORAGE_KEY = "grocery_final_cart_state";

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [quantities, setQuantities] = useState({});
  const [cartItems, setCartItems] = useState({});
  const [wishlist, setWishlist] = useState({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (!saved) return;
      const parsed = JSON.parse(saved);
      setQuantities(parsed.quantities || {});
      setCartItems(parsed.cartItems || {});
      setWishlist(parsed.wishlist || {});
    } catch (error) {
      console.error("Failed to load cart state", error);
    }
  }, []);

  useEffect(() => {
    const payload = { quantities, cartItems, wishlist };
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(payload));
  }, [quantities, cartItems, wishlist]);

  const getQuantity = (productId, fallback = 1) => {
    if (!productId) return fallback;
    return quantities[productId] ?? fallback;
  };

  const incrementQty = (productId) => {
    if (!productId) return;
    setQuantities((prev) => ({ ...prev, [productId]: (prev[productId] || 1) + 1 }));
  };

  const decrementQty = (productId) => {
    if (!productId) return;
    setQuantities((prev) => ({ ...prev, [productId]: Math.max((prev[productId] || 1) - 1, 1) }));
  };

  const toggleWishlist = (productId) => {
    if (!productId) return;
    setWishlist((prev) => ({ ...prev, [productId]: !prev[productId] }));
  };

  const addToCart = (productId, count = 1) => {
    if (!productId) return;
    const qty = Number(count) > 0 ? Number(count) : 1;
    setCartItems((prev) => ({ ...prev, [productId]: (prev[productId] || 0) + qty }));
  };

  const cartCount = useMemo(
    () => Object.values(cartItems).reduce((sum, qty) => sum + qty, 0),
    [cartItems]
  );

  const value = useMemo(
    () => ({
      quantities,
      cartItems,
      wishlist,
      cartCount,
      getQuantity,
      incrementQty,
      decrementQty,
      toggleWishlist,
      addToCart,
    }),
    [quantities, cartItems, wishlist, cartCount]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
};
