import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL_FINANCE || "http://localhost:7073";

// Create axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

// ✅ Add request interceptor to automatically attach auth token
apiClient.interceptors.request.use(
  (config) => {
    // Get token from cookie (react-auth-kit stores it there)
    const authCookie = document.cookie
      .split("; ")
      .find((row) => row.startsWith("_auth="));

    if (authCookie) {
      const token = authCookie.split("=")[1];
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// ✅ Add response interceptor for better error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      console.error("Unauthorized - redirecting to login");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export const accountAPI = {
  getAllAccounts: (pageNumber = 1, pageSize = 10, search = "") => {
    console.log("API Base URL:", API_BASE_URL);
    return apiClient.get("/api/v1/account", {
      params: { pageNumber, pageSize, search },
    });
  },

  getAccountById: (id) => {
    return apiClient.get(`/api/v1/account/${id}`);
  },

  createAccount: (data) => {
    return apiClient.post("/api/v1/account/createAccount", data);
  },

  updateAccount: (id, data) => {
    return apiClient.put(`/api/v1/account/updateAccount/${id}`, data);
  },

  deleteAccount: (id) => {
    return apiClient.delete(`/api/v1/account/${id}`);
  },
};

export const accountTypeAPI = {
  getAllAccountTypes: () => {
    return apiClient.get("/api/v1/account-type/getAllAccountTypes");
  },
};

export default apiClient;