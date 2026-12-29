import "./LuxuryExperience.css";
import { FaMountain, FaWineGlassAlt, FaSpa, FaUtensils } from "react-icons/fa";

export default function LuxuryExperience() {
  return (
    <section className="experience-section">
      <div className="container">
        <span className="experience-subtitle">Luxury Lifestyle</span>

        <h2>Experience More Than Just a Stay</h2>

        <p>
          Every destination offers breathtaking scenery, authentic culture and
          unforgettable luxury experiences carefully curated for your journey.
        </p>

        <div className="experience-grid">
          <div className="experience-card">
            <FaMountain />
            <h5>Mountain Views</h5>
          </div>

          <div className="experience-card">
            <FaWineGlassAlt />
            <h5>Wine Estates</h5>
          </div>

          <div className="experience-card">
            <FaSpa />
            <h5>Spa Retreats</h5>
          </div>

          <div className="experience-card">
            <FaUtensils />
            <h5>Fine Dining</h5>
          </div>
        </div>
      </div>
    </section>
  );
}
