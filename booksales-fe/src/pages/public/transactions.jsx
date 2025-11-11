import { useEffect, useState } from "react";
import { createTransaction, getTransactions } from "../../_services/transactions";
import { storageURL } from "../../_api";
import { useNavigate } from "react-router-dom";

export default function Transactions() {
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 🧠 Ambil transaksi user saat komponen dimount
  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const data = await getTransactions();
      setTransactions(data);
    } catch (err) {
      console.error("Gagal ambil transaksi:", err);
      setError("Gagal memuat data transaksi.");
    } finally {
      setLoading(false);
    }
  };

  // 💰 Simulasi beli buku
  const handleBuy = async (bookId) => {
    try {
      const payload = { book_id: bookId }; // Pastikan backend terima field ini
      await createTransaction(payload);
      alert("Transaksi berhasil!");
      fetchTransactions(); // refresh list transaksi
    } catch (err) {
      console.error("Gagal buat transaksi:", err);
      alert("Gagal melakukan pembelian. Pastikan sudah login.");
      navigate("/login");
    }
  };

  if (loading) {
    return <p className="text-center mt-10 text-gray-500">Memuat transaksi...</p>;
  }

  if (error) {
    return <p className="text-center text-red-500 mt-10">{error}</p>;
  }

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <h1 className="text-2xl font-semibold text-gray-800 mb-6">Transaksi Saya</h1>

      {/* List Transaksi */}
      {transactions.length === 0 ? (
        <p className="text-gray-600">Belum ada transaksi.</p>
      ) : (
        <div className="space-y-4">
          {transactions.map((tx) => (
            <div
              key={tx.id}
              className="p-4 border border-gray-200 rounded-lg shadow-sm flex items-center justify-between"
            >
              <div className="flex items-center space-x-4">
                {tx.book?.cover && (
                  <img
                    src={`${storageURL}/${tx.book.cover}`}
                    alt={tx.book.title}
                    className="w-16 h-20 object-cover rounded"
                  />
                )}
                <div>
                  <h3 className="font-semibold text-gray-800">{tx.book?.title}</h3>
                  <p className="text-sm text-gray-600">Penulis: {tx.book?.author?.name}</p>
                  <p className="text-sm text-gray-600">Tanggal: {new Date(tx.created_at).toLocaleDateString()}</p>
                </div>
              </div>
              <span
                className={`px-3 py-1 text-sm font-medium rounded-full ${
                  tx.status === "completed"
                    ? "bg-green-100 text-green-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {tx.status || "pending"}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Tombol Simulasi Beli */}
      <div className="mt-8 text-center">
        <button
          onClick={() => handleBuy(1)} // Ganti ID buku sesuai kebutuhan
          className="px-5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
        >
          Beli Buku Contoh (ID 1)
        </button>
      </div>
    </div>
  );
}
