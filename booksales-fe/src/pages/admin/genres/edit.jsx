import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { updateGenre } from "../../../_services/genres";
import API from "../../../_api";

export default function EditGenre() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  useEffect(() => {
    const fetchGenre = async () => {
      try {
        const res = await API.get(`/genres/${id}`);
        setFormData({
          name: res.data.data.name || "",
          description: res.data.data.description || "",
        });
      } catch (err) {
        console.error(err);
        alert("Gagal mengambil data genre!");
      }
    };
    fetchGenre();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateGenre(id, formData);
      alert("Genre berhasil diperbarui!");
      navigate("/admin/genres");
    } catch (err) {
      console.error(err);
      alert("Terjadi kesalahan saat update genre.");
    }
  };

  return (
    <section className="bg-white dark:bg-gray-900 min-h-screen">
      <div className="max-w-2xl mx-auto py-8">
        <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
          Edit Genre
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Genre Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="mt-1 block w-full p-2 border rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white"
              required
            />
          </div>

          <div>
            <label
              htmlFor="description"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              className="mt-1 block w-full p-2 border rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white"
            ></textarea>
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate("/admin/genres")}
              className="px-5 py-2.5 bg-gray-300 hover:bg-gray-400 text-gray-800 rounded-lg"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 bg-indigo-700 hover:bg-indigo-800 text-white rounded-lg"
            >
              Simpan
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
