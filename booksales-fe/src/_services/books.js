// _services/books.js
import API from "../_api/index";

// ✅ Public / User
export const getBooks = async () => {
  try {
    const { data } = await API.get("/books");
    return data.data;
  } catch (error) {
    console.error("Error fetching books:", error);
    throw error;
  }
};

export const showBook = async (id) => {
  try {
    const { data } = await API.get(`/books/${id}`);
    return data.data;
  } catch (error) {
    console.error("Error showing book:", error);
    throw error;
  }
};

// ✅ Admin only (token + admin middleware di backend)
export const createBook = async (data) => {
  try {
    const response = await API.post("/books", data);
    return response.data;
  } catch (error) {
    console.error("Error creating book:", error.response?.data || error);
    throw error;
  }
};

export const updateBook = async (id, data) => {
  try {
    const formData = new FormData();
    for (const key in data) formData.append(key, data[key]);
    formData.append("_method", "PUT");

    const response = await API.post(`/books/${id}`, formData);
    return response.data;
  } catch (error) {
    console.error("Error updating book:", error.response?.data || error);
    throw error;
  }
};

export const deleteBook = async (id) => {
  try {
    const response = await API.delete(`/books/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error deleting book:", error.response?.data || error);
    throw error;
  }
};
