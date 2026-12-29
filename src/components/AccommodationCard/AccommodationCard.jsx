import "./AccommodationCard.css";
import { Link } from "react-router-dom";
import { FaHeart, FaRegHeart, FaMapMarkerAlt } from "react-icons/fa";
import { useState } from "react";

import {
  addFavorite,
  removeFavorite,
  isFavorite,
} from "../../utils/favorites";

export default function AccommodationCard({ stay }) {
  const [favorite, setFavorite] = useState(isFavorite(stay.Id));

  function toggleFavorite() {
    if (favorite) {
      removeFavorite(stay.Id);
    } else {
      addFavorite(stay);
    }

    setFavorite(!favorite);
  }

  const image =
    stay.ImageGallery?.length > 0
      ? stay.ImageGallery[0].ImageUrl
      : "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80";

  const title =
    stay.AccoDetail?.en?.Name ||
    (stay.Shortname && stay.Shortname !== "..."
      ? stay.Shortname
      : "Luxury Stay");

  const location =
    stay.LocationInfo?.MunicipalityInfo?.Name?.en ||
    stay.LocationInfo?.RegionInfo?.Name?.en ||
    "South Tyrol";

  const category = stay.AccoCategoryId;

  let badge = "Luxury";

  if (category?.includes("5")) badge = "★★★★★";
  else if (category?.includes("4")) badge = "★★★★";
  else if (category?.includes("3")) badge = "★★★";
  else if (category?.includes("2")) badge = "Premium";
  else if (category?.includes("1")) badge = "Boutique";

  return (
    <div className="luxury-card">
      <div className="image-wrapper">
        <img src={image} alt={title} className="luxury-image" />

        <button className="favorite-btn" onClick={toggleFavorite}>
          {favorite ? <FaHeart /> : <FaRegHeart />}
        </button>

        <span className="category-badge">{badge}</span>
      </div>

      <div className="card-content">
        <h3>{title}</h3>

        <p className="location">
          <FaMapMarkerAlt />
          {location}
        </p>

        <div className="card-footer">
          <span className="type">
            {stay.AccoTypeId?.replace(/([A-Z])/g, " ")
              .replace("Hotel Pension", "Hotel")
              .replace("Bed Breakfast", "B&B")
              .trim()}
          </span>

          <Link to={`/details/${stay.Id}`} className="details-btn">
            Explore Stay →
          </Link>
        </div>
      </div>
    </div>
  );
}