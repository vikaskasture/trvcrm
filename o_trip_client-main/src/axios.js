import axios from "axios";

export const baseURL = "http://localhost:3001";

export const axiosInstance = axios.create({
  baseURL,
});

axiosInstance.interceptors.request.use(function (config) {
  const token = localStorage.getItem("token");
  config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default axiosInstance;
