import { NavLink, useNavigate } from "react-router-dom";
import "../styles/Navbar.css";


const Navbar: React.FC = () => {
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <div className="navbar-logo" onClick={() => navigate("/")}>
        📝 My Blog
      </div>
      <div className="navbar-links">
        <NavLink to="/" className="nav-item">
          Trang chủ
        </NavLink>
        <NavLink to="/create" className="nav-item">
          Viết bài
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
