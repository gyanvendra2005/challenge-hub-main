import axios from "axios";

export const judge0 = axios.create({
  baseURL: "http://localhost:2358",
  headers: {
    "Content-Type": "application/json",
  },
});