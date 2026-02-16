// src/hooks/useProducts.js
import { useState, useEffect } from "react";

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        // Try to get from localStorage first (with updated quantities)
        let localProducts = JSON.parse(localStorage.getItem("products"));

        if (localProducts && localProducts.length > 0) {
          setProducts(localProducts);
        } else {
          // Fetch fresh data from products.json
          const response = await fetch("/products.json");
          const data = await response.json();
          setProducts(data);
          localStorage.setItem("products", JSON.stringify(data));
        }
      } catch (error) {
        console.error("Error loading products:", error);
        // Fallback to empty array
        setProducts([]);
      } finally {
        setIsLoading(false);
      }
    };

    loadProducts();
  }, []);

  // Function to refresh products (useful after checkout)
  const refreshProducts = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/products.json");
      const data = await response.json();

      // Get current localStorage products to preserve quantities
      const currentProducts =
        JSON.parse(localStorage.getItem("products")) || [];

      // Merge: use quantities from localStorage if they exist, otherwise use fresh data
      const mergedProducts = data.map((freshProduct) => {
        const existingProduct = currentProducts.find(
          (p) => p.id === freshProduct.id,
        );
        return existingProduct || freshProduct;
      });

      setProducts(mergedProducts);
      localStorage.setItem("products", JSON.stringify(mergedProducts));
    } catch (error) {
      console.error("Error refreshing products:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Function to update a product quantity
  const updateProductQuantity = (productId, newQuantity) => {
    setProducts((prev) => {
      const updated = prev.map((p) =>
        p.id === productId ? { ...p, quantity: newQuantity } : p,
      );
      localStorage.setItem("products", JSON.stringify(updated));
      return updated;
    });
  };

  return { products, isLoading, refreshProducts, updateProductQuantity };
}
