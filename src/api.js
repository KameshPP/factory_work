// src/api.js
import axios from "axios";

const token = localStorage.getItem("token");

const api = axios.create({
  baseURL: `${import.meta.env.VITE_BASE_URL}/api`,
  headers: token ? { Authorization: `Bearer ${token}` } : {},
});

export default api;
