import { API } from "../_api/index";

export const login = async ({ email, password }) => {
  try {
    const { data } = await API.post("/login", { email, password });

    // Simpan token & user di localStorage
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    return data;
  } catch (error) {
    if (error.response) {
      console.error("Login error:", error.response.data);
      throw new Error(error.response.data.message || "Invalid credentials");
    }
    throw new Error("Network error");
  }
};
