import apiClient from "./apiClient";

export const authService = {
  signup: async (payload) => {
    const { data } = await apiClient.post("/auth/signup", payload);
    return data.data;
  },

  login: async (payload) => {
    const { data } = await apiClient.post("/auth/login", payload);
    return data.data;
  },

  logout: async () => {
    const { data } = await apiClient.post("/auth/logout");
    return data;
  },

  getProfile: async () => {
    const { data } = await apiClient.get("/auth/profile");
    return data.data;
  },

  updateProfile: async (payload) => {
    const { data } = await apiClient.put("/auth/profile", payload);
    return data.data;
  },
};

