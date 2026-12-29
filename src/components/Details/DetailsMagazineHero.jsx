import { useState } from "react";
import { FaHeart, FaMapMarkerAlt } from "react-icons/fa";

import { addFavorite, removeFavorite, isFavorite } from "../../utils/favorites";
import "./DetailsMagazineHero.css";

export default function DetailsMagazineHero({ stay }) {
  const image =
    stay.ImageGallery?.[0]?.ImageUrl ||
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200";

  const title = stay.AccoDetail?.en?.Name || stay.Shortname || "Luxury Stay";

  const location =
    stay.LocationInfo?.MunicipalityInfo?.Name?.en ||
    stay.LocationInfo?.RegionInfo?.Name?.en ||
    "South Tyrol";

  const description =
    stay.AccoDetail?.en?.BaseText ||
    stay.AccoDetail?.en?.Description ||
    "Experience refined hospitality surrounded by breathtaking scenery and timeless luxury.";

  const [favorite, setFavorite] = useState(isFavorite(stay.Id));
  const toggleFavorite = () => {
    if (favorite) {
      removeFavorite(stay.Id);
    } else {
      addFavorite(stay);
    }

    setFavorite(!favorite);
  };

  return (
    <section className="magazine">
      <div className="container">
        <span className="collection">Luxury Collection</span>

        <div className="magazine-grid">
          <div className="left">
            <span className="badge">{stay.AccoCategoryId || "Luxury"}</span>

            <h1>{title}</h1>

            <div className="meta">
              <p>
                <FaMapMarkerAlt />
                {location}
              </p>

              <p>{stay.AccoTypeId}</p>
            </div>

            <p className="description">{description}</p>

            <button
              className={favorite ? "save-btn saved" : "save-btn"}
              onClick={toggleFavorite}
            >
              <FaHeart />
              {favorite ? "Saved" : "Save Stay"}
            </button>
          </div>

          <div className="right">
            <img src={image} alt={title} />
          </div>
        </div>
      </div>
    </section>
  );
}
