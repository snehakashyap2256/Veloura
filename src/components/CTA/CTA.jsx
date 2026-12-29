import "./CTA.css";
import { Link } from "react-router-dom";

export default function CTA() {
  return (
    <section className="cta-section">
      <div className="cta-overlay"></div>

      <div className="container">
        <div className="cta-content">
          <span className="cta-tag">YOUR NEXT DESTINATION AWAITS</span>

          <h2 className="cta-title">
            Discover Extraordinary
            <br />
            Luxury Stays
          </h2>

          <p className="cta-text">
            Explore elegant hotels, boutique retreats and premium accommodations
            curated for unforgettable experiences.
          </p>

          <Link to="/explore" className="cta-btn">
            Explore Accommodations
          </Link>
        </div>
      </div>
    </section>
  );
}
