import { Navigate, Outlet } from "react-router-dom";

export default function AdminRoute() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (role !== "admin") {
    // Kalau bukan admin, arahkan ke halaman utama user
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
