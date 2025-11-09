import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../../../_api";
import { updateAuthor } from "../../../_services/authors";

export default function EditAuthor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    bio: "",
    photo: null,
  });
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    const fetchAuthor = async () => {
      try {
        const res = await API.get(`/authors/${id}`);
        const author = res?.data?.data;

        setFormData({
          name: author?.name || "",
          bio: author?.bio || "",
          photo: null, // jangan simpan URL di sini
        });

        // kalau backend kirim path image, simpan di preview
        if (author?.photo) {
          const photoUrl =
            author.photo.startsWith("http") || author.photo.startsWith("/")
              ? author.photo
              : `${import.meta.env.VITE_API_BASE_URL}/${author.photo}`;
          setPreview(photoUrl);
        }

        setLoading(false);
      } catch (err) {
        console.error("Fetch error:", err);
        alert("Failed to fetch author data");
        setLoading(false);
      }
    };

    fetchAuthor();
  }, [id]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files && files.length > 0) {
      setFormData({ ...formData, [name]: files[0] });
      setPreview(URL.createObjectURL(files[0]));
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const form = new FormData();
      form.append("name", formData.name);
      form.append("bio", formData.bio);
      if (formData.photo instanceof File) {
        form.append("photo", formData.photo);
      }
      form.append("_method", "PUT");

      await updateAuthor(id, form);
      alert("Author updated successfully!");
      navigate("/admin/authors");
    } catch (err) {
      console.error("Update error:", err);
      alert("Error updating author!");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-gray-600 dark:text-gray-300 text-lg">Loading...</p>
      </div>
    );
  }

  return (
    <section className="bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="max-w-2xl mx-auto py-8">
        <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
          Edit Author
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="mt-1 block w-full p-2 border rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Bio
            </label>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              rows="4"
              className="mt-1 block w-full p-2 border rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white"
            ></textarea>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Photo
            </label>

            {preview && (
              <div className="my-3">
                <img
                  src={preview}
                  alt="Author"
                  className="w-24 h-24 rounded-lg object-cover"
                />
              </div>
            )}

            <input
              type="file"
              name="photo"
              accept="image/*"
              onChange={handleChange}
              className="mt-1 block w-full text-gray-900 dark:text-white"
            />
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate("/admin/authors")}
              className="px-5 py-2.5 bg-gray-300 hover:bg-gray-400 text-gray-800 rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 bg-indigo-700 hover:bg-indigo-800 text-white rounded-lg"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
