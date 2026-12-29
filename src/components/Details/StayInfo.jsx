import "./StayInfo.css";
import {
  FaHotel,
  FaStar,
  FaMapMarkerAlt,
  FaMountain,
  FaGlobe,
  FaLanguage,
} from "react-icons/fa";

export default function StayInfo({ stay }) {
  const type = stay.AccoTypeId || "Accommodation";

  const category = stay.AccoCategoryId
    ? stay.AccoCategoryId.replace("stars", " ★")
    : "Luxury";

  const municipality =
    stay.LocationInfo?.MunicipalityInfo?.Name?.en || "Unknown";

  const region = stay.LocationInfo?.RegionInfo?.Name?.en || "South Tyrol";

  const altitude = stay.Altitude || "N/A";

  const languages = stay.HasLanguage?.join(", ") || "English";

  return (
    <section className="stay-info-section">
      <div className="container">
        <div className="info-strip">
          <div className="info-item">
            <FaHotel />
            <span className="label">Accommodation</span>
            <h5>{type}</h5>
          </div>

          <div className="info-item">
            <FaStar />
            <span className="label">Category</span>
            <h5>{category}</h5>
          </div>

          <div className="info-item">
            <FaMapMarkerAlt />
            <span className="label">Municipality</span>
            <h5>{municipality}</h5>
          </div>

          <div className="info-item">
            <FaGlobe />
            <span className="label">Region</span>
            <h5>{region}</h5>
          </div>

          <div className="info-item">
            <FaMountain />
            <span className="label">Altitude</span>
            <h5>{altitude} m</h5>
          </div>

          <div className="info-item">
            <FaLanguage />
            <span className="label">Languages</span>
            <h5>{languages}</h5>
          </div>
        </div>
      </div>
    </section>
  );
}
