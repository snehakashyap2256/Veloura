import "./AboutStay.css";

export default function AboutStay({ stay }) {
  const description =
    stay.AccoDetail?.en?.BaseText ||
    stay.AccoDetail?.en?.Description ||
    "Nestled in the heart of South Tyrol, this accommodation combines timeless elegance with breathtaking natural surroundings, offering an unforgettable luxury escape.";

  return (
    <section className="about-stay">
      <div className="container">
        <div className="about-header">
          <span>EDITOR'S NOTE</span>
          <h2>About This Stay</h2>
        </div>

        <div className="about-content">
          <div className="about-left">
            <h3>Designed for unforgettable luxury experiences.</h3>

            <p className="drop-cap">{description}</p>
          </div>

          <div className="about-right">
            <div className="quote-card">
              <span className="quote-mark">“</span>

              <p>
                Luxury isn't about extravagance. It's about unforgettable
                moments surrounded by exceptional comfort.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
