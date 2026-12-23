import useAuthStore from "@/stores/auth.store";
import axios, { type AxiosInstance } from "axios"

const BASE_URL = import.meta.env.VITE_API_URL
const api: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  // timeout: 600000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const csrfToken = useAuthStore.getState().csrftoken;

  if (csrfToken) {
    config.headers.set("x-csrf-token", csrfToken);
  } else {
    config.headers.delete("x-csrf-token");
  }

  return config;
});

api.interceptors.response.use((response) => {
  const csrfToken = response.headers["x-csrf-token"];

  if (typeof csrfToken === "string" && csrfToken.length > 0) {
    useAuthStore.getState().updateCsrfToken(csrfToken);
  }

  return response;
});

export { api }