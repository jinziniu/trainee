
import axios, { AxiosHeaders, type InternalAxiosRequestConfig } from "axios";
import { getAuth, signOut } from "firebase/auth";

export const api = axios.create({
  baseURL: "http://localhost:8000",
});

api.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const auth = getAuth();
    const user = auth.currentUser;

    if (user) {
      const token = await user.getIdToken();

      const headers = new AxiosHeaders(config.headers);
      headers.set("Authorization", `Bearer ${token}`);

      config.headers = headers;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const status = error.response?.status;
    const originalRequest = error.config;


    if (status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      const auth = getAuth();
      const user = auth.currentUser;

      try {
 
        if (user) {
          const newToken = await user.getIdToken(true);

          const newHeaders = new AxiosHeaders(originalRequest.headers);
          newHeaders.set("Authorization", `Bearer ${newToken}`);

          originalRequest.headers = newHeaders;

          
          return api(originalRequest);
        }
      } catch (err) {
        console.error("Token refresh failed", err);
      }

      
      await signOut(auth);
      window.location.href = "/login"; 
    }

    return Promise.reject(error);
  }
);
