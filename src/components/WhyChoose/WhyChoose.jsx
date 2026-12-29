import "./WhyChoose.css";
import {
  FaHotel,
  FaShieldAlt,
  FaGem,
  FaHeart,
} from "react-icons/fa";

export default function WhyChoose() {
  return (
    <section className="why-section">

      <div className="container">

        <div className="row align-items-center">

          {/* LEFT */}

          <div className="col-lg-5">

            <span className="why-small">
              WHY CHOOSE VELOURA
            </span>

            <h2 className="why-title">
              Luxury Beyond
              <br />
              Every Stay
            </h2>

            <p className="why-text">
              At Veloura, every accommodation is chosen to
              inspire unforgettable journeys. Explore elegant
              hotels, boutique retreats and premium stays through
              a seamless luxury experience.
            </p>

            <button className="discover-btn">
              Discover Collection
            </button>

          </div>

          {/* RIGHT */}

          <div className="col-lg-7">

            <div className="row g-4">

              <div className="col-md-6">

                <div className="glass-card">

                  <FaHotel className="glass-icon"/>

                  <h4>Premium Stays</h4>

                  <p>
                    Luxury hotels, villas and boutique
                    accommodations selected with care.
                  </p>

                </div>

              </div>

              <div className="col-md-6">

                <div className="glass-card">

                  <FaShieldAlt className="glass-icon"/>

                  <h4>Trusted Listings</h4>

                  <p>
                    Browse authentic accommodations
                    from reliable tourism sources.
                  </p>

                </div>

              </div>

              <div className="col-md-6">

                <div className="glass-card">

                  <FaGem className="glass-icon"/>

                  <h4>Luxury Experience</h4>

                  <p>
                    Elegant design crafted for
                    sophisticated travelers.
                  </p>

                </div>

              </div>

              <div className="col-md-6">

                <div className="glass-card">

                  <FaHeart className="glass-icon"/>

                  <h4>Save Favorites</h4>

                  <p>
                    Build your dream collection
                    of unforgettable stays.
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}