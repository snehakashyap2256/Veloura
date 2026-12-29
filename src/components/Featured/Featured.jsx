import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Featured.css";

import { getAccommodations } from "../../api/accommodationApi";

import { FaMapMarkerAlt, FaArrowRight } from "react-icons/fa";

export default function Featured() {
  const [stays, setStays] = useState([]);

  useEffect(() => {
    fetchStays();
  }, []);

  async function fetchStays() {
    try {
      const data = await getAccommodations(1, 50);

      const filtered = (data.Items || []).filter((stay) => {
        return (
          stay.ImageGallery?.length > 0 &&
          stay.ImageGallery[0].ImageUrl &&
          stay.Shortname &&
          stay.Shortname !== "..." &&
          stay.LocationInfo?.MunicipalityInfo
        );
      });

      setStays(filtered.slice(0, 6));
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <section className="featured-section">
      <div className="container">
        <div className="featured-heading">
          <span>FEATURED COLLECTION</span>

          <h2>Luxury Accommodations</h2>

          <p>Explore beautiful accommodations from our live travel database.</p>
        </div>

        <div className="row g-4">
          {stays.map((stay) => {
            const image = stay.ImageGallery?.[0]?.ImageUrl;

            const title =
              stay.Shortname && stay.Shortname !== "..."
                ? stay.Shortname
                : stay.AccoDetail?.en?.Name || "Luxury Stay";

            const city =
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

            const type =
              stay.AccoTypeId?.replace(/([A-Z])/g, " $1")
                .replace("Hotel Pension", "Hotel")
                .replace("Bed Breakfast", "B&B")
                .trim() || "Accommodation";

            return (
              <div className="col-lg-4 col-md-6" key={stay.Id}>
                <div className="featured-card">
                  <div className="featured-image">
                    <img src={image} alt={title} />

                    <span className="category-badge">{badge}</span>
                  </div>

                  <div className="featured-content">
                    <h4>{title}</h4>

                    <p className="location">
                      <FaMapMarkerAlt />
                      {city}
                    </p>

                    <div className="card-footer">
                      <span className="type">{type}</span>

                      <Link to={`/details/${stay.Id}`} className="details-btn">
                        View
                        <FaArrowRight />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
