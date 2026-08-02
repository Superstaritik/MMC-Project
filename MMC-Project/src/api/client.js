import axios from "axios";

const API = axios.create({
  baseURL: "https://mmc.languagenectar.in/api/v1",
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  config.headers.zoneid = "a1614dbe-4732-11ee-9702-dee6e8d77be4";

  return config;
});

export default API;