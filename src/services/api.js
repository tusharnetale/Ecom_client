

import axios from "axios";

const API = axios.create({
  baseURL: "https://ecom-backend-p3i0.onrender.com/api",
});

// Request interceptor
API.interceptors.request.use(
  (req) => {
    const token = localStorage.getItem("token");

    if (token) {
      req.headers.Authorization = `Bearer ${token}`;
    }

    return req;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default API;

// https://ecom-backend-p3i0.onrender.com

// http://localhost:8000/api