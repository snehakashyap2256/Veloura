import "./Footer.css";
import { Link } from "react-router-dom";
import {
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaPinterestP,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
} from "react-icons/fa";

export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="container">
          <div className="row gy-5">
            {/* Brand */}

            <div className="col-lg-4">
              <h2 className="footer-logo">Veloura</h2>

              <p className="footer-about">
                Discover luxurious accommodations, boutique hotels, elegant
                villas and unforgettable stays around the world.
              </p>

              <div className="footer-social">
                <a href="#">
                  <FaInstagram />
                </a>

                <a href="#">
                  <FaFacebookF />
                </a>

                <a href="#">
                  <FaTwitter />
                </a>

                <a href="#">
                  <FaPinterestP />
                </a>
              </div>
            </div>

            {/* Links */}

            <div className="col-lg-2 col-md-4">
              <h5>Explore</h5>

              <ul>
                <li>
                  <Link to="/">Home</Link>
                </li>

                <li>
                  <Link to="/explore">Explore</Link>
                </li>

                <li>
                  <Link to="/favorites">Favorites</Link>
                </li>

                <li>
                  <Link to="/about">About</Link>
                </li>
              </ul>
            </div>

            {/* Support */}

            <div className="col-lg-2 col-md-4">
              <h5>Support</h5>

              <ul>
                <li>
                  <a href="#">Help Center</a>
                </li>

                <li>
                  <a href="#">Privacy Policy</a>
                </li>

                <li>
                  <a href="#">Terms & Conditions</a>
                </li>

                <li>
                  <a href="#">Contact Us</a>
                </li>
              </ul>
            </div>

            {/* Contact */}

            <div className="col-lg-4 col-md-4">
              <h5>Contact</h5>

              <div className="contact-item">
                <FaMapMarkerAlt />

                <span>Luxury Travel Worldwide</span>
              </div>

              <div className="contact-item">
                <FaEnvelope />

                <span>hello@veloura.com</span>
              </div>

              <div className="contact-item">
                <FaPhoneAlt />

                <span>+91 98765 43210</span>
              </div>
            </div>
          </div>

          <hr />

          <div className="copyright">
            © 2026 Veloura. Crafted with elegance.
          </div>
        </div>
      </footer>
    </>
  );
}
