import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoute() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token) {
    // Belum login → wajib login dulu
    return <Navigate to="/login" replace />;
  }

  if (role !== "user") {
    // Kalau bukan user (admin), arahkan ke dashboard admin
    return <Navigate to="/admin" replace />;
  }

  return <Outlet />; // Boleh lanjut kalau user biasa
}
