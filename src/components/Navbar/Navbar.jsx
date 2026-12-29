import "./Navbar.css";
import Logo from "../Logo/Logo";

import { NavLink, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const initials = currentUser? currentUser.name.split(" ").map((word) => word[0]).join("").toUpperCase(): "";

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
   <nav className="navbar navbar-expand-lg veloura-navbar">
      <div className="container">
        <Logo />

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarMenu">
          <ul className="navbar-nav mx-auto nav-pill">
            <li className="nav-item">
              <NavLink to="/" end className="nav-link">
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/explore" className="nav-link">
                Explore
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/favorites" className="nav-link">
                Favorites
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/about" className="nav-link">
                About
              </NavLink>
            </li>
          </ul>

          {!currentUser ? (
            <div className="d-flex gap-2">
              <button
                className="login-btn"
                onClick={() => navigate("/login")}
              >
                Login
              </button>

              <button
                className="signup-btn"
                onClick={() => navigate("/signup")}
              >
                Sign Up
              </button>
            </div>
          ) : (
            <div className="dropdown">
              <button
                type="button"
                className="btn profile-btn1 dropdown-toggle"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                {initials}
              </button>
              <ul className="dropdown-menu dropdown-menu-end shadow">
                <li className="px-3 py-2">
                  <h6 className="mb-0">{currentUser.name}</h6>

                  <small>{currentUser.email}</small>
                </li>

                <li>
                  <hr className="dropdown-divider" />
                </li>

                <li>
                  <Link className="dropdown-item" to="/profile">
                    My Profile
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" to="/favorites">
                    Favorites
                  </Link>
                </li>

                <li>
                  <hr className="dropdown-divider" />
                </li>

                <li>
                  <button className="dropdown-item" onClick={handleLogout}>
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
