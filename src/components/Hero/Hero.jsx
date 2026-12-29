import "./Hero.css";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <div
      id="heroCarousel"
      className="carousel slide carousel-fade hero-carousel"
      data-bs-ride="carousel"
      data-bs-interval="5000"
      data-bs-pause="false"
    >
      <div className="carousel-inner">

        {/* Slide 1 */}
        <div className="carousel-item active">
          <div
            className="hero-slide"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=2000&q=80')",
            }}
          >
            <div className="hero-overlay"></div>

            <div className="container h-100 d-flex align-items-center">

              <div className="hero-card">

                <span className="hero-tag">
                  CURATED LUXURY STAYS
                </span>

                <h1 className="hero-title">
                  Discover
                </h1>

                <h2 className="hero-script">
                  Beautiful Stays
                </h2>

                <p className="hero-text">
                  Explore handpicked luxury hotels, boutique resorts
                  and elegant accommodations for unforgettable journeys.
                </p>

                <div className="hero-buttons">

                  <Link to="/explore" className="btn btn-gold">
                    Explore Stays
                  </Link>

                  <Link to="/about" className="btn btn-outline-light">
                    Learn More
                  </Link>

                </div>

              </div>

            </div>

          </div>
        </div>

        {/* Slide 2 */}

        <div className="carousel-item">

          <div
            className="hero-slide"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=2000&q=80')",
            }}
          >
            <div className="hero-overlay"></div>

            <div className="container h-100 d-flex align-items-center">

              <div className="hero-card">

                <span className="hero-tag">
                  TROPICAL ESCAPES
                </span>

                <h1 className="hero-title">
                  Escape Into
                </h1>

                <h2 className="hero-script">
                  Paradise
                </h2>

                <p className="hero-text">
                  Wake up beside crystal-clear waters and enjoy
                  breathtaking luxury resorts across the globe.
                </p>

                <div className="hero-buttons">

                  <Link to="/explore" className="btn btn-gold">
                    Explore Resorts
                  </Link>

                  <Link to="/about" className="btn btn-outline-light">
                    Learn More
                  </Link>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* Slide 3 */}

        <div className="carousel-item">

          <div
            className="hero-slide"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=2000&q=80')",
            }}
          >
            <div className="hero-overlay"></div>

            <div className="container h-100 d-flex align-items-center">

              <div className="hero-card">

                <span className="hero-tag">
                  PREMIUM DESTINATIONS
                </span>

                <h1 className="hero-title">
                  Stay Beyond
                </h1>

                <h2 className="hero-script">
                  Expectations
                </h2>

                <p className="hero-text">
                  From modern luxury hotels to exclusive villas,
                  discover accommodations designed for every journey.
                </p>

                <div className="hero-buttons">

                  <Link to="/explore" className="btn btn-gold">
                    View Collection
                  </Link>

                  <Link to="/about" className="btn btn-outline-light">
                    Learn More
                  </Link>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Indicators */}

      <div className="carousel-indicators">

        <button
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide-to="0"
          className="active"
        ></button>

        <button
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide-to="1"
        ></button>

        <button
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide-to="2"
        ></button>

      </div>

    </div>
  );
}