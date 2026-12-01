import { Navigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import "./Auth.css";

export default function Profile() {
  const { user, loading, logout } = useAuth();

  if (loading) {
    return <p>Đang tải thông tin...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Thông tin tài khoản</h1>

        <p>ID: {user.id}</p>

        <p>Email: {user.email}</p>

        <p>Trạng thái: Đã đăng nhập</p>

        <button
          className="auth-button"
          onClick={logout}
        >
          Đăng xuất
        </button>
      </div>
    </div>
  );
}