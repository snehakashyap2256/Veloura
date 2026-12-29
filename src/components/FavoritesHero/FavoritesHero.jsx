import "./FavoritesHero.css";

export default function FavoritesHero({ total }) {
  return (
    <section className="favorites-hero">
      <div className="hero-overlay"></div>

      <div className="container">
        <div className="favorites-content">
          <span>YOUR COLLECTION</span>

          <h1>
            Saved Luxury
            <br />
            Experiences
          </h1>

          <p>
            Every destination you love, beautifully curated in one elegant
            collection.
          </p>

          <div className="favorites-counter">
            <h2>{total}</h2>

            <small>Saved Stays</small>
          </div>
        </div>
      </div>
    </section>
  );
}
