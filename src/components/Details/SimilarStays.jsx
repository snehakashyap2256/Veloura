import { useEffect, useState } from "react";
import { getAccommodations } from "../../api/accommodationApi";
import StayCard from "../AccommodationCard/AccommodationCard";

import "./SimilarStays.css";

export default function SimilarStays({ stay }) {
  const [similar, setSimilar] = useState([]);

  useEffect(() => {
    loadSimilar();
  }, [stay]);

  async function loadSimilar() {
    try {
      const data = await getAccommodations(1, 200);

      const filtered = data.Items.filter((item) => {
        return item.Id !== stay.Id && item.AccoTypeId === stay.AccoTypeId;
      }).slice(0, 4);

      setSimilar(filtered);
    } catch (err) {
      console.log(err);
    }
  }

  if (similar.length === 0) return null;

  return (
    <section className="similar-section">
      <div className="container">
        <div className="similar-heading">
          <span>You May Also Love</span>

          <h2>Similar Luxury Stays</h2>

          <p>
            Explore more premium accommodations selected for your next
            unforgettable journey.
          </p>
        </div>

        <div className="row g-4">
          {similar.map((item) => (
            <div className="col-lg-3 col-md-6" key={item.Id}>
              <StayCard stay={item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
