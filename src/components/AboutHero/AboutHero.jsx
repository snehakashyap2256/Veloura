import "./AboutHero.css";

export default function AboutHero() {
  return (
    <section className="about-hero">
      <div className="container">
        {/* Heading */}

        <div className="about-heading text-center">
          <span>ABOUT VELOURA</span>

          <h1>
            Luxury Begins
            <br />
            With Every Journey
          </h1>

          <p>
            Discover a collection of elegant accommodations curated for
            unforgettable travel experiences. Every stay tells a story of
            comfort, sophistication and timeless hospitality.
          </p>
        </div>
        
        {/* Bottom */}

        <div className="about-bottom">
          <div>
            <h2>2026</h2>
            <span>Founded</span>
          </div>

          <div>
            <h2>Live</h2>
            <span>Tourism API</span>
          </div>

          <div>
            <h2>Luxury</h2>
            <span>Collection</span>
          </div>
        </div>
      </div>
    </section>
  );
}
