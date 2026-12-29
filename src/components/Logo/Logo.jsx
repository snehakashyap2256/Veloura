import "./Logo.css";
import { Link } from "react-router-dom";

export default function Logo() {
  return (
    <Link to="/" className="veloura-logo text-decoration-none">
      <div className="logo-icon">
        <span className="logo-star">✦</span>
        <h1>V</h1>
      </div>

      <div className="logo-text">
        <h2>VELOURA</h2>
        <p>Luxury Accommodation</p>
      </div>
    </Link>
  );
}
