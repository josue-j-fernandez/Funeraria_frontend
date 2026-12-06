// src/api/axiosClient.ts
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL?.trim();
const TOKEN_KEY = "jwtToken";

if (!API_URL) {
  throw new Error(
    "La variable de entorno VITE_API_URL no está configurada."
  );
}

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

// Interceptor de solicitudes
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(TOKEN_KEY);

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor de respuestas
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (
      axios.isAxiosError(error) &&
      error.response?.status === 401
    ) {
      const isLoginRequest =
        error.config?.url === "/users/login";

      if (!isLoginRequest) {
        console.warn(
          "Sesión expirada o no autorizada. Cerrando sesión..."
        );

        localStorage.removeItem(TOKEN_KEY);

        if (window.location.pathname !== "/login") {
          window.location.href = "/login";
        }
      }
    }

    return Promise.reject(error);
  }
);

export default api;