// _services/authors.js
import API from "../_api/index";

export const getAuthors = async () => {
  const { data } = await API.get("/authors");
  return data.data;
};

export const createAuthor = async (data) => {
  try {
    const formData = new FormData();

    // kirim semua key dari form input
    for (const key in data) {
      formData.append(key, data[key]);
    }

    // kirim ke backend Laravel pakai multipart/form-data
    const response = await API.post("/authors", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  } catch (error) {
    console.error("Error creating author:", error.response?.data || error);
    throw error;
  }
};

export const updateAuthor = async (id, formData) => {
  try {
    const res = await API.post(`/authors/${id}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return res.data;
  } catch (err) {
    console.error("Update Author Error:", err.response?.data || err.message);
    throw err;
  }
};

export const deleteAuthor = async (id) => {
  try {
    await API.delete(`/authors/${id}`)
  } catch (error) {
    console.log(error);
    throw error
  }
};
