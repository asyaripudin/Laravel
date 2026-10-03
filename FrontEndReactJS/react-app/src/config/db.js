import axios from "axios";

const api=import.meta.env.VITE_API;
console.log("API BASE URL:", api);

const customFetch = axios.create({
  baseURL: api,
});

export default customFetch