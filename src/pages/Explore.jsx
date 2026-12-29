import { useEffect, useState } from "react";

import ExploreHero from "../components/ExploreHero/ExploreHero";
import SearchBar from "../components/SearchBar/SearchBar";
import AccommodationGrid from "../components/AccommodationGrid/AccommodationGrid";
import LuxuryExperience from "../components/LuxuryExperience/LuxuryExperience";

import { getAccommodations } from "../api/accommodationApi";

export default function Explore() {
  const [accommodations, setAccommodations] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    fetchAccommodations();
  }, []);

  useEffect(() => {
    filterData();
  }, [selectedLocation, selectedCategory, accommodations]);

  async function fetchAccommodations() {
    try {
      setLoading(true);

      // Load first 200 accommodations
      const data = await getAccommodations(1, 200);

      setAccommodations(data.Items || []);
      setFiltered(data.Items || []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  // Create unique locations
  const locations = [
    ...new Set(
      accommodations
        .map(
          (stay) =>
            stay.LocationInfo?.MunicipalityInfo?.Name?.en ||
            stay.LocationInfo?.RegionInfo?.Name?.en,
        )
        .filter(Boolean),
    ),
  ].sort();

  function filterData() {
    let result = [...accommodations];

    // Destination Filter
    if (selectedLocation) {
      result = result.filter((stay) => {
        const location =
          stay.LocationInfo?.MunicipalityInfo?.Name?.en ||
          stay.LocationInfo?.RegionInfo?.Name?.en ||
          "";

        return location === selectedLocation;
      });
    }

    // Category Filter
    if (selectedCategory !== "all") {
      result = result.filter((stay) => {
        const type = stay.AccoTypeId || "";

        switch (selectedCategory) {
          case "Hotel":
            return (
              type.includes("Hotel") ||
              type.includes("HotelPension") ||
              type.includes("Garni")
            );

          case "Apartment":
            return type.includes("Apartment") || type.includes("Residence");

          case "Camping":
            return type.includes("Camping");

          case "Farm":
            return type.includes("Farm") || type.includes("Agriturismo");

          default:
            return true;
        }
      });
    }

    setFiltered(result);
  }

  return (
    <>
      <ExploreHero />

      <SearchBar
        locations={locations}
        selectedLocation={selectedLocation}
        setSelectedLocation={setSelectedLocation}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      <div className="container mt-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2
            style={{
              fontFamily: "Cormorant Garamond",
              color: "#0B1F3A",
              fontWeight: "700",
            }}
          >
            Luxury Collection
          </h2>

          <span
            style={{
              color: "#C9A227",
              fontWeight: "600",
              fontSize: "1rem",
            }}
          >
            {filtered.length} Accommodations Found
          </span>
        </div>

        <AccommodationGrid accommodations={filtered} loading={loading} />
        <LuxuryExperience />
      </div>
    </>
  );
}
