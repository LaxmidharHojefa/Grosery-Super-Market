import apiClient from "./apiClient";

export const productService = {
  getProducts: async (params = {}) => {
    const { data } = await apiClient.get("/products", { params });
    return data;
  },

  getPopularProducts: async () => {
    const { data } = await apiClient.get("/products/popular");
    return data.data || [];
  },

  getDealProducts: async () => {
    const { data } = await apiClient.get("/products/deals");
    return data.data || [];
  },

  getProductById: async (id) => {
    const { data } = await apiClient.get(`/products/${id}`);
    return data.data;
  },

  getReviews: async (id) => {
    const { data } = await apiClient.get(`/products/${id}/reviews`);
    return data.data || [];
  },

  addReview: async (id, payload) => {
    const { data } = await apiClient.post(`/products/${id}/reviews`, payload);
    return data;
  },
};

