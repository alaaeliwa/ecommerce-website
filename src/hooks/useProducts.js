import { useQuery } from "@tanstack/react-query";

const API_BASE = "https://fakestoreapi.com";

export function useProducts() {
  return useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const response = await fetch(`${API_BASE}/products`);
      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }
      return response.json();
    },
  });
}

export function useProduct(id) {
  return useQuery({
    queryKey: ["product", id],
    queryFn: async () => {
      const response = await fetch(`${API_BASE}/products/${id}`);
      if (!response.ok) {
        throw new Error("Failed to fetch product");
      }
      return response.json();
    },
    enabled: !!id, // عشان ما يشتغل إلا إذا في id
  });
}

/**
 * جلب قائمة التصنيفات
 */
export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const response = await fetch(`${API_BASE}/products/categories`);
      if (!response.ok) {
        throw new Error("Failed to fetch categories");
      }
      return response.json();
    },
  });
}

export function useProductsByCategory(category) {
  return useQuery({
    queryKey: ["products", "category", category],
    queryFn: async () => {
      const response = await fetch(`${API_BASE}/products/category/${category}`);
      if (!response.ok) {
        throw new Error("Failed to fetch products by category");
      }
      return response.json();
    },
    enabled: !!category,
  });
}
