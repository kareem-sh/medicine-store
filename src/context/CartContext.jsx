/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useEffect, useContext } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  // Store products for quantity checking
  const [products, setProducts] = useState([]);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Load products for quantity validation
  useEffect(() => {
    const loadProducts = () => {
      try {
        const localProducts = JSON.parse(localStorage.getItem("products"));
        if (localProducts && localProducts.length > 0) {
          setProducts(localProducts);
        }
      } catch (error) {
        console.error("Error loading products for cart validation:", error);
      }
    };

    loadProducts();

    // Listen for product updates
    const handleStorageChange = (e) => {
      if (e.key === "products") {
        loadProducts();
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // Check if product can be added based on available quantity
  const canAddToCart = (productId, requestedQuantity = 1) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return true; // Allow if product not found (edge case)

    const cartItem = cart.find((item) => item.id === productId);
    const alreadyInCart = cartItem ? cartItem.quantity : 0;

    return alreadyInCart + requestedQuantity <= product.quantity;
  };

  // Add to cart with quantity validation
  const addToCart = (product) => {
    if (!canAddToCart(product.id, 1)) {
      return false; // Cannot add more than available
    }

    setCart((prev) => {
      const existingItem = prev.find((item) => item.id === product.id);
      if (existingItem) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item,
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    return true;
  };

  // Update quantity with validation
  const updateQuantity = (id, amount) => {
    const product = products.find((p) => p.id === id);
    if (!product) return;

    setCart((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newQty = Math.max(1, (item.quantity || 1) + amount);

          // Don't exceed available quantity
          if (newQty > product.quantity) {
            return item; // Keep current quantity
          }

          return { ...item, quantity: newQty };
        }
        return item;
      }),
    );
  };

  const removeFromCart = (id) =>
    setCart((prev) => prev.filter((item) => item.id !== id));

  const clearCart = () => setCart([]);

  // Updated: Sum price * quantity
  const total = cart.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0,
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        total,
        canAddToCart,
        setProducts, // For updating products from other components
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
