import axios from "axios";

const customFetch = axios.create({
  baseURL: import.meta.env.VITE_API_URL,

  // Mengizinkan browser mengirim dan menerima cookies
  withCredentials: true,

  // Dukungan CSRF jika menggunakan Laravel Sanctum
  withXSRFToken: true,

  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

export default customFetch;