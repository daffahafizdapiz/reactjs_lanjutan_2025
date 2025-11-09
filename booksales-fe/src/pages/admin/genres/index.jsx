import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getGenres, deleteGenres } from "../../../_services/genres";
import { MoreVertical, Edit, Trash2 } from "lucide-react";

export default function AdminGenres() {
  const [genres, setGenres] = useState([]);
  const [openDropdownId, setOpenDropdownId] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getGenres();
        setGenres(data);
      } catch (error) {
        console.error("Error fetching genres:", error);
      }
    };
    fetchData();
  }, []);

  const toggleDropdown = (id) => {
    setOpenDropdownId(openDropdownId === id ? null : id);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this genre?");
    if (!confirmDelete) return;

    try {
      await deleteGenres(id);
      setGenres(genres.filter((genre) => genre.id !== id));
      alert("Genre deleted successfully!");
    } catch (error) {
      console.error("Error deleting genre:", error);
      alert("Failed to delete genre!");
    }
  };

  return (
    <section className="bg-gray-50 dark:bg-gray-900 p-3 sm:p-5 min-h-screen">
      <div className="bg-white dark:bg-gray-800 relative shadow-md sm:rounded-lg overflow-hidden">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-between p-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Genres List
          </h2>
          <Link
            to="/admin/genres/create"
            className="text-white bg-indigo-700 hover:bg-indigo-800 font-medium rounded-lg text-sm px-4 py-2"
          >
            + Add Genre
          </Link>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
            <thead className="text-xs uppercase bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Description</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {genres.length > 0 ? (
                genres.map((genre) => (
                  <tr
                    key={genre.id}
                    className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
                  >
                    <td className="px-4 py-3">{genre.id}</td>
                    <td className="px-4 py-3">{genre.name}</td>
                    <td className="px-4 py-3">
                      {genre.description ? genre.description : "-"}
                    </td>

                    <td className="px-4 py-3 flex justify-end relative">
                      {/* Dropdown Trigger */}
                      <button
                        onClick={() => toggleDropdown(genre.id)}
                        className="p-2 text-gray-600 hover:text-gray-900 rounded-lg focus:outline-none dark:text-gray-400 dark:hover:text-gray-100"
                      >
                        <MoreVertical className="w-5 h-5" />
                      </button>

                      {/* Dropdown Menu */}
                      {openDropdownId === genre.id && (
                        <div
                          className="absolute right-0 z-10 w-40 bg-white rounded-md shadow-lg dark:bg-gray-700"
                          style={{ top: "110%" }}
                        >
                          <ul className="py-1 text-sm text-gray-700 dark:text-gray-200">
                            <li>
                              <Link
                                to={`/admin/genres/edit/${genre.id}`}
                                className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600"
                              >
                                <Edit className="w-4 h-4" />
                                Edit
                              </Link>
                            </li>
                            <li>
                              <button
                                onClick={() => handleDelete(genre.id)}
                                className="flex items-center gap-2 px-4 py-2 w-full text-left hover:bg-gray-100 dark:hover:bg-gray-600"
                              >
                                <Trash2 className="w-4 h-4 text-red-500" />
                                Delete
                              </button>
                            </li>
                          </ul>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="4"
                    className="text-center text-gray-500 py-4 dark:text-gray-400"
                  >
                    No genres found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
