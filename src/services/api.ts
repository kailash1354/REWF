import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL
  ? `${import.meta.env.VITE_API_BASE_URL}/api`
  : "http://localhost:4000/api";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("buildestate_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const configUrl = error.config?.url || "";
      const userStr = localStorage.getItem("buildestate_user");

      // CRITICAL FIX: Prevent token wipeout if an Admin mistakenly hits a normal user endpoint
      const isStoredAdmin = userStr && userStr.includes('"role":"admin"');
      const isMeEndpoint = configUrl.includes("/users/me");

      if (!(isMeEndpoint && isStoredAdmin)) {
        localStorage.removeItem("buildestate_token");
        localStorage.removeItem("buildestate_user");
        window.dispatchEvent(new Event("auth-expired"));
      }
    }
    return Promise.reject(error);
  },
);

export const userAPI = {
  register: (data: {
    fullName: string;
    email: string;
    phone: string;
    password: string;
  }) =>
    apiClient.post("/users/register", {
      name: data.fullName,
      email: data.email,
      password: data.password,
      phone: data.phone,
    }),
  login: (data: { email: string; password: string; rememberMe?: boolean }) =>
    apiClient.post("/users/login", data),
  forgotPassword: (email: string) => apiClient.post("/users/forgot", { email }),
  resetPassword: (token: string, password: string) =>
    apiClient.post(`/users/reset/${token}`, { password }),
  verifyEmail: (token: string) => apiClient.get(`/users/verify/${token}`),
  getProfile: () => apiClient.get("/users/me"),
  getProfileDashboard: () => apiClient.get("/users/me/dashboard"),
  updateProfile: (payload: any) => apiClient.put("/users/me", payload),
  uploadAvatar: (formData: FormData) =>
    apiClient.post("/users/me/avatar", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  changePassword: (payload: any) =>
    apiClient.put("/users/me/password", payload),
  toggleFavorite: (propertyId: string) =>
    apiClient.post(`/users/me/favorites/${propertyId}`),
  trackRecentView: (propertyId: string) =>
    apiClient.post(`/users/me/recent-viewed/${propertyId}`),
  logout: () => apiClient.post("/users/logout"),
  deleteAccount: () => apiClient.delete("/users/me"),
  adminLogin: (data: { email: string; password: string }) =>
    apiClient.post("/users/admin", data),
};

export const propertiesAPI = {
  getAll: () => apiClient.get("/products/list"),
  getById: (id: string) => apiClient.get(`/products/single/${id}`),
};

export const userListingsAPI = {
  create: (formData: FormData, onProgress?: (progress: number) => void) =>
    apiClient.post("/user/properties", formData, {
      headers: { "Content-Type": "multipart/form-data" },
      onUploadProgress: (e) =>
        onProgress &&
        e.total &&
        onProgress(Math.round((e.loaded * 100) / e.total)),
    }),
  getMyListings: () => apiClient.get("/user/properties"),
  update: (id: string, formData: FormData) =>
    apiClient.put(`/user/properties/${id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  delete: (id: string) => apiClient.delete(`/user/properties/${id}`),
};

export const appointmentsAPI = {
  schedule: (data: any) => apiClient.post("/appointments/schedule", data),
  getByUser: () => apiClient.get("/appointments/user"),
  cancel: (id: string, reason?: string) =>
    apiClient.put(`/appointments/cancel/${id}`, { cancelReason: reason }),
};

export const aiAPI = {
  search: (data: any) => apiClient.post("/ai/search", data),
  locationTrends: (city: string) =>
    apiClient.get(`/locations/${encodeURIComponent(city)}/trends`),
  validateKeys: () => apiClient.post("/ai/validate-keys", {}),
};

export const apiKeyStorage = {
  getGithubKey: () => localStorage.getItem("buildestate_github_key") || "",
  getFirecrawlKey: () =>
    localStorage.getItem("buildestate_firecrawl_key") || "",
  setGithubKey: (key: string) =>
    localStorage.setItem("buildestate_github_key", key),
  setFirecrawlKey: (key: string) =>
    localStorage.setItem("buildestate_firecrawl_key", key),
  hasKeys: () =>
    !!(
      localStorage.getItem("buildestate_github_key") &&
      localStorage.getItem("buildestate_firecrawl_key")
    ),
  clear: () => {
    localStorage.removeItem("buildestate_github_key");
    localStorage.removeItem("buildestate_firecrawl_key");
  },
};

export const contactAPI = {
  submit: (data: any) => apiClient.post("/forms/submit", data),
};

export const adminAPI = {
  notifications: {
    list: () => apiClient.get("/admin/notifications"),
    create: (payload: any) => apiClient.post("/admin/notifications", payload),
    update: (id: string, payload: any) =>
      apiClient.put(`/admin/notifications/${id}`, payload),
    delete: (id: string) => apiClient.delete(`/admin/notifications/${id}`),
  },
  administrators: {
    list: () => apiClient.get("/admin/administrators"),
    create: (payload: any) => apiClient.post("/admin/administrators", payload),
    update: (id: string, payload: any) =>
      apiClient.put(`/admin/administrators/${id}`, payload),
    delete: (id: string) => apiClient.delete(`/admin/administrators/${id}`),
  },
  dashboard: () => apiClient.get("/admin/stats/overview"),
  settings: {
    get: () => apiClient.get("/admin/settings"),
    update: (payload: any) => apiClient.put("/admin/settings", payload),
  },
};

export const settingsAPI = {
  get: () => apiClient.get("/settings"),
};

export default apiClient;
