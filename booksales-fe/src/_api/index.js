// _api/index.js
import axios from "axios";

const baseURL = "http://127.0.0.1:8000/api"; 
const storageURL = "http://127.0.0.1:8000/storage/books"; 

const API = axios.create({
  baseURL,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

export { storageURL };
export default API;
