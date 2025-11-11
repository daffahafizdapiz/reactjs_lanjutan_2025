// _services/genres.js
import API from "../_api/index";

// ✅ Public / User
export const getGenres = async () => {
  try {
    const { data } = await API.get("/genres");
    return data.data;
  } catch (error) {
    console.error("Error fetching genres:", error);
    throw error;
  }
};

export const showGenre = async (id) => {
  try {
    const { data } = await API.get(`/genres/${id}`);
    return data.data;
  } catch (error) {
    console.error("Error showing genre:", error);
    throw error;
  }
};

// ✅ Admin only
export const createGenre = async (data) => {
  try {
    const response = await API.post("/genres", data);
    return response.data;
  } catch (error) {
    console.error("Error creating genre:", error.response?.data || error);
    throw error;
  }
};

export const updateGenre = async (id, data) => {
  try {
    const formData = new FormData();
    for (const key in data) formData.append(key, data[key]);
    formData.append("_method", "PUT");

    const response = await API.post(`/genres/${id}`, formData);
    return response.data;
  } catch (error) {
    console.error("Error updating genre:", error.response?.data || error);
    throw error;
  }
};

export const deleteGenres = async (id) => {
  try {
    const response = await API.delete(`/genres/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error deleting genre:", error.response?.data || error);
    throw error;
  }
};
