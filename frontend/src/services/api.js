import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080",
});

// ✅ Common Authorization Header
export const header = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

export default API;
