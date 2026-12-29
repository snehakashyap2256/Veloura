import { useEffect, useState } from "react";
import AccommodationCard from "../components/AccommodationCard/AccommodationCard";
import FavoritesHero from "../components/FavoritesHero/FavoritesHero";
import { getFavorites } from "../utils/favorites";

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    loadFavorites();
  }, []);

  function loadFavorites() {
    setFavorites(getFavorites());
  }

  return (
    <>
      <FavoritesHero total={favorites.length} />

      <section className="container py-5">
        <div className="text-center mb-5">
          <span className="text-warning fw-semibold">YOUR COLLECTION</span>

          <h1 className="display-4 mt-3">Favorite Luxury Stays</h1>

          <p className="text-muted">
            Your handpicked accommodations, ready for your next journey.
          </p>
        </div>

        <div className="row g-4">
          {favorites.length > 0 ? (
            favorites.map((stay) => (
              <div className="col-lg-4 col-md-6" key={stay.Id}>
                <AccommodationCard stay={stay} />
              </div>
            ))
          ) : (
            <div className="text-center py-5">
              <h3>No Favorites Yet ❤️</h3>

              <p className="text-muted">Save accommodations while exploring.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
