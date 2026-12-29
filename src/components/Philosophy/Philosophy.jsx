import "./Philosophy.css";
import { FaGem, FaGlobeEurope, FaHeart } from "react-icons/fa";

export default function Philosophy() {
  return (
    <section className="philosophy-section">
      <div className="container">
        <div className="philosophy-heading text-center">
          <span>OUR PHILOSOPHY</span>

          <h2>
            More Than Places.
            <br />
            We Curate Experiences.
          </h2>

          <p>
            Every destination has a story. Every stay should leave a memory.
            Veloura connects travelers with accommodations that combine
            elegance, comfort and authenticity.
          </p>
        </div>

        <div className="row g-4">
          <div className="col-lg-4">
            <div className="philosophy-card">
              <div className="icon">
                <FaGem />
              </div>

              <h3>Curated Luxury</h3>

              <p>
                Every accommodation is selected to reflect elegance, exceptional
                comfort and timeless style.
              </p>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="philosophy-card">
              <div className="icon">
                <FaGlobeEurope />
              </div>

              <h3>Discover Beautiful Places</h3>

              <p>
                Explore hidden gems, boutique hotels, mountain escapes and
                coastal retreats from one place.
              </p>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="philosophy-card">
              <div className="icon">
                <FaHeart />
              </div>

              <h3>Travel With Meaning</h3>

              <p>
                Every journey should inspire, create memories and connect people
                with extraordinary places.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
