// _services/authors.js
import API from "../_api/index";

// ✅ Public / User
export const getAuthors = async () => {
  try {
    const { data } = await API.get("/authors");
    return data.data;
  } catch (error) {
    console.error("Error fetching authors:", error);
    throw error;
  }
};

export const showAuthor = async (id) => {
  try {
    const { data } = await API.get(`/authors/${id}`);
    return data.data;
  } catch (error) {
    console.error("Error showing author:", error);
    throw error;
  }
};

// ✅ Admin only
export const createAuthor = async (data) => {
  try {
    const formData = new FormData();
    for (const key in data) formData.append(key, data[key]);

    const response = await API.post("/authors", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return response.data;
  } catch (error) {
    console.error("Error creating author:", error.response?.data || error);
    throw error;
  }
};

export const updateAuthor = async (id, data) => {
  try {
    const formData = new FormData();
    for (const key in data) formData.append(key, data[key]);
    formData.append("_method", "PUT");

    const res = await API.post(`/authors/${id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return res.data;
  } catch (err) {
    console.error("Error updating author:", err.response?.data || err);
    throw err;
  }
};

export const deleteAuthor = async (id) => {
  try {
    const response = await API.delete(`/authors/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error deleting author:", error.response?.data || error);
    throw error;
  }
};
