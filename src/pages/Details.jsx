import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { getAccommodationById } from "../api/accommodationApi";

import DetailsHero from "../components/Details/DetailsMagazineHero";
import StayInfo from "../components/Details/StayInfo";
import DetailsMagazineHero from "../components/Details/DetailsMagazineHero";
import AboutStay from "../components/Details/AboutStay";
import Location from "../components/Details/Location";
import SimilarStays from "../components/Details/SimilarStays";

export default function Details() {
  const { id } = useParams();

  const [stay, setStay] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStay();
  }, [id]);

  async function fetchStay() {
    try {
      const data = await getAccommodationById(id);

      setStay(data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return <div className="text-center py-5">Loading...</div>;
  }

  if (!stay) {
    return <div className="text-center py-5">Accommodation Not Found</div>;
  }

  return (
    <>
      <DetailsMagazineHero stay={stay} />

      <StayInfo stay={stay} />
       <AboutStay stay={stay} />
       <Location stay={stay} />
       <SimilarStays stay={stay} />
    </>
  );
}
