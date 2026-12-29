import "./OurStory.css";

export default function OurStory() {
  return (
    <section className="story-section">
      <div className="container">
        <div className="row align-items-center">
          {/* Images */}

          <div className="col-lg-6">
            <div className="story-images">
              <img
                className="story-img large"
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80"
                alt=""
              />

              <img
                className="story-img small"
                src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80"
                alt=""
              />
            </div>
          </div>

          {/* Content */}

          <div className="col-lg-6">
            <span className="story-tag">OUR STORY</span>

            <h2 className="story-title">
              Curating Luxury
              <br />
              One Stay at a Time
            </h2>

            <p className="story-text">
              Veloura was created with one purpose—to make discovering
              extraordinary accommodations effortless. Instead of searching
              through endless listings, travelers deserve a carefully curated
              collection of elegant hotels, boutique resorts, mountain retreats,
              and luxurious villas.
            </p>

            <p className="story-text">
              Powered by live accommodation data and wrapped in a refined
              experience, Veloura blends technology with timeless hospitality to
              inspire your next unforgettable journey.
            </p>

            <div className="story-box">
              <h3>Luxury isn't about extravagance.</h3>

              <p>
                It's about comfort, authenticity, and creating memories that
                stay with you long after the journey ends.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
