import { useEffect, useState } from "react";
import "./Stats.css";
import { getFeaturedStays } from "../../api/accommodationApi";

import {
  FaHotel,
  FaMapMarkedAlt,
  FaBuilding,
  FaLanguage,
} from "react-icons/fa";

export default function Stats() {
  const [stats, setStats] = useState({
    stays: 0,
    destinations: 0,
    types: 0,
    languages: 0,
  });

  useEffect(() => {
    loadStats();
  }, []);

  async function loadStats() {
    const data = await getFeaturedStays();

    const destinations = new Set();
    const types = new Set();
    const languages = new Set();

    data.forEach((stay) => {
      if (stay.LocationInfo?.MunicipalityInfo?.Name?.en) {
        destinations.add(stay.LocationInfo.MunicipalityInfo.Name.en);
      }

      if (stay.AccoType?.Id) {
        types.add(stay.AccoType.Id);
      }

      if (stay.HasLanguage) {
        stay.HasLanguage.forEach((lang) => languages.add(lang));
      }
    });

    setStats({
      stays: data.length,
      destinations: destinations.size,
      types: types.size,
      languages: languages.size,
    });
  }

  return (
    <section className="stats-section">
      <div className="container">
        <div className="stats-heading">
          <span>LIVE DATA</span>

          <h2>Explore Without Limits</h2>

          <p>Discover accommodations powered by live tourism information.</p>
        </div>

        <div className="row g-4">
          <div className="col-lg-3 col-md-6">
            <div className="stat-card">
              <FaHotel className="stat-icon" />
              <h3>{stats.stays}+</h3>
              <p>Luxury Stays</p>
            </div>
          </div>

          <div className="col-lg-3 col-md-6">
            <div className="stat-card">
              <FaMapMarkedAlt className="stat-icon" />
              <h3>{stats.destinations}</h3>
              <p>Destinations</p>
            </div>
          </div>

          <div className="col-lg-3 col-md-6">
            <div className="stat-card">
              <FaBuilding className="stat-icon" />
              <h3>{stats.types}</h3>
              <p>Accommodation Types</p>
            </div>
          </div>

          <div className="col-lg-3 col-md-6">
            <div className="stat-card">
              <FaLanguage className="stat-icon" />
              <h3>{stats.languages}</h3>
              <p>Languages</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
