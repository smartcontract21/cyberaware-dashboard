// src/utils/axios.js
import axios from "axios";

const accessToken = localStorage.getItem("accessToken");

const api = axios.create({
  baseURL: "http://65.21.111.210:8000/api/",
  headers: {
    Authorization: accessToken ? `Bearer ${accessToken}` : "",
  },
});

export default api;

