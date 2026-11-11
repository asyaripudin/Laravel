import axios from "axios";

const customFetch = axios.create({
baseURL: "https://api-laravel-ten.vercel.app/api",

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
