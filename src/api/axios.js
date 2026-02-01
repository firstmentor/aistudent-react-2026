import axios from "axios";

const instance = axios.create({
  baseURL: "http://localhost:3000/api",
  withCredentials: true, // JWT cookie bhejne ke liye
});

export default instance;
