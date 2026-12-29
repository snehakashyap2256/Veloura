import { Link, Navigate, useNavigate } from "react-router-dom";
import {
  FaEnvelope,
  FaHeart,
  FaCompass,
  FaSignOutAlt,
  FaUserCircle,
} from "react-icons/fa";

import { getCurrentUser } from "../utils/storage";
import { getFavorites } from "../utils/favorites";
import { logoutUser } from "../utils/auth";

import "./Profile.css";

export default function Profile() {
  const navigate = useNavigate();

  const user = getCurrentUser();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const favorites = getFavorites();

  const initials = user.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  function handleLogout() {
    logoutUser();
    navigate("/login");
  }

  return (
    <section className="profile-page">
      <div className="container">
        <div className="passport-card">
          <div className="passport-left">
            <div className="avatar">{initials}</div>

            <h2>{user.name}</h2>

            <span className="member-tag">Luxury Explorer</span>
          </div>

          <div className="passport-right">
            <div className="info-row">
              <FaEnvelope />
              <div>
                <small>Email</small>
                <h5>{user.email}</h5>
              </div>
            </div>

            <div className="info-row">
              <FaHeart />
              <div>
                <small>Saved Stays</small>
                <h5>{favorites.length}</h5>
              </div>
            </div>

            <div className="info-row">
              <FaCompass />
              <div>
                <small>Membership</small>
                <h5>Premium</h5>
              </div>
            </div>
          </div>
        </div>

        {/* Statistics */}

        <div className="stats-grid">
          <div className="stat-card">
            <FaHeart />
            <h2>{favorites.length}</h2>
            <p>Saved Stays</p>
          </div>

          <div className="stat-card">
            <FaUserCircle />
            <h2>Active</h2>
            <p>Status</p>
          </div>

          <div className="stat-card">
            <FaCompass />
            <h2>VELOURA</h2>
            <p>Luxury Member</p>
          </div>
        </div>

        {/* Buttons */}

        <div className="profile-actions">
          <Link to="/favorites" className="profile-btn">
            ❤️ My Favorites
          </Link>

          <Link to="/explore" className="profile-btn outline">
            Explore More
          </Link>

          <button onClick={handleLogout} className="logout-btn">
            <FaSignOutAlt />
            Logout
          </button>
        </div>
      </div>
    </section>
  );
}
