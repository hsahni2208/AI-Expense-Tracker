import axios from "axios";

const API = axios.create({
  baseURL: "https://ai-expense-backend-x2kq.onrender.com/api",
});

// attach token
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

// handle 401 globally
API.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response && err.response.status === 401) {
      localStorage.removeItem("token");
      window.location.replace("/"); // force logout
    }
    return Promise.reject(err);
  }
);

export default API;
