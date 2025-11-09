// _services/genres.js
import API from "../_api";

export const getGenres = async () => {
  const { data } = await API.get("/genres");
  return data.data;
};

export const createGenre = async (data) => {
  try {
    const response = await API.post("/genres", data);
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const updateGenre = async (id, data) => {
  try {
    const formData = new FormData();

    for (const key in data) {
      formData.append(key, data[key]);
    }

    formData.append("_method", "PUT");

    const response = await API.post(`/genres/${id}`, formData);
    return response.data;
  } catch (error) {
    console.log(error);
    throw error
  }
};

export const deleteGenres = async (id) => {
  try {
    await API.delete(`/genres/${id}`)
  } catch (error) {
    console.log(error);
    throw error
  }
};