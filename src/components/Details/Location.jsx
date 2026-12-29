import "./Location.css";
import { FaMapMarkerAlt, FaMountain, FaGlobeEurope } from "react-icons/fa";

export default function Location({ stay }) {
  const municipality =
    stay.LocationInfo?.MunicipalityInfo?.Name?.en || "Unknown";

  const region = stay.LocationInfo?.RegionInfo?.Name?.en || "South Tyrol";

  const altitude = stay.Altitude || "N/A";

  const latitude = stay.GpsInfo?.Latitude || stay.Latitude || 46.4983;

  const longitude = stay.GpsInfo?.Longitude || stay.Longitude || 11.3548;

  return (
    <section className="location-section">
      <div className="container">
        <div className="location-title">
          <span>DISCOVER</span>

          <h2>The Destination</h2>

          <p>
            Discover where your luxury stay is located and explore the
            breathtaking surroundings.
          </p>
        </div>

        <div className="location-wrapper">
          <div className="location-map">
            <iframe
              title="Accommodation Location"
              src={`https://maps.google.com/maps?q=${latitude},${longitude}&z=15&output=embed`}
              loading="lazy"
            ></iframe>
          </div>

          <div className="location-info">
            <div className="info-box">
              <FaMapMarkerAlt />

              <div>
                <span>Municipality</span>

                <h4>{municipality}</h4>
              </div>
            </div>

            <div className="info-box">
              <FaGlobeEurope />

              <div>
                <span>Region</span>

                <h4>{region}</h4>
              </div>
            </div>

            <div className="info-box">
              <FaMountain />

              <div>
                <span>Altitude</span>

                <h4>{altitude} m</h4>
              </div>
            </div>

            <div className="coordinates">
              <h5>Coordinates</h5>

              <p>{latitude}</p>

              <p>{longitude}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
