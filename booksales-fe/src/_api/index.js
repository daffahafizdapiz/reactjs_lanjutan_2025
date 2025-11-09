// _api/index.js
import axios from "axios";

const API = axios.create({
  // baseURL: "http://akmal-bc.karyakreasi.id/api",
  baseURL: "http://127.0.0.1:8000/api",
});

export default API;
