import "./AccommodationGrid.css";
import AccommodationCard from "../AccommodationCard/AccommodationCard";

export default function AccommodationGrid({ accommodations, loading }) {
  if (loading) {
    return (
      <section className="grid-section">
        <div className="container">
          <div className="text-center py-5">
            <div className="spinner-border text-warning" role="status"></div>

            <p className="mt-3 loading-text">Discovering luxury stays...</p>
          </div>
        </div>
      </section>
    );
  }

  if (accommodations.length === 0) {
    return (
      <section className="grid-section">
        <div className="container">
          <div className="empty-state">
            <h2>No accommodations found</h2>

            <p>Try another destination or category.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="grid-section">
      <div className="container">
        <div className="row g-4">
          {accommodations.map((stay) => (
            <div className="col-lg-4 col-md-6" key={stay.Id}>
              <AccommodationCard stay={stay} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
