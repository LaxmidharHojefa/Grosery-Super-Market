import apiClient from "./apiClient";

export const categoryService = {
  getCategories: async () => {
    const { data } = await apiClient.get("/categories");
    return data.data || [];
  },
};

