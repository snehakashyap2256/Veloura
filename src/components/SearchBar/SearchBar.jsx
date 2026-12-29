import "./SearchBar.css";
import { FaMapMarkerAlt } from "react-icons/fa";

export default function SearchBar({
  locations,
  selectedLocation,
  setSelectedLocation,
  selectedCategory,
  setSelectedCategory,
}) {
  const categories = [
    { label: "All", value: "all" },
    { label: "Hotels", value: "Hotel" },
    { label: "Apartments", value: "Apartment" },
    { label: "Camping", value: "Camping" },
    { label: "Farm Stay", value: "Farm" },
  ];

  return (
    <section className="search-wrapper">
      <div className="container">
        <div className="search-box">
          <div className="location-select">
            <FaMapMarkerAlt className="location-icon" />

            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
            >
              <option value="">Choose Destination</option>

              {locations.map((location) => (
                <option key={location} value={location}>
                  {location}
                </option>
              ))}
            </select>
          </div>

          <div className="category-list">
            {categories.map((category) => (
              <button
                key={category.value}
                className={
                  selectedCategory === category.value
                    ? "category-btn active"
                    : "category-btn"
                }
                onClick={() => setSelectedCategory(category.value)}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
