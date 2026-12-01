import { NavLink, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";

function Navbar({ cartCount = 0 }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="header">
      <div className="container nav-container">
        <NavLink to="/" className="logo">
          Care<span>Beauty</span>
        </NavLink>

        <nav className="nav-menu">
          <NavLink to="/" end>
            Trang chủ
          </NavLink>

          <NavLink to="/products">
            Sản phẩm
          </NavLink>

          <NavLink to="/about-us">
            Giới thiệu
          </NavLink>

          <NavLink to="/contact">
            Liên hệ
          </NavLink>

          <NavLink to="/cart">
            Giỏ hàng ({cartCount})
          </NavLink>

          {user ? (
            <>
              <span className="user-name">
                Xin chào,{" "}
                {typeof user === "string"
                  ? user
                  : user.fullName || user.name || user.email}
              </span>

              <button
                type="button"
                className="logout-btn"
                onClick={handleLogout}
              >
                Đăng xuất
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login">
                Đăng nhập
              </NavLink>

              <NavLink to="/register">
                Đăng ký
              </NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;