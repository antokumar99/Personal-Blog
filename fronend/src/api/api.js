import axios from "axios";

// Axios instance for backend API
const api = axios.create({
  baseURL: "http://localhost:5000/api", // backend URL
});

export default api;