import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram, faLinkedin, faTwitter } from "@fortawesome/free-brands-svg-icons";
import "./Footer.css";
import { faX } from "@fortawesome/free-solid-svg-icons";
import { faXTwitter } from "@fortawesome/free-brands-svg-icons/faXTwitter";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Brand */}
        <div className="footer-section">
          <h3 className="footer-logo">ProBrand</h3>
          <p className="footer-text">
            Building professional and scalable web solutions.
          </p>
           <p className="footer-text">
            Email: atharvasureshpatil2042@gmail.com
          </p>
          <p className="footer-text">
            Contact: 8080926724
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Social Media */}
        <div className="footer-section">
          <h4>Follow Us</h4>
<div className="social-icons">
  <a
    href="https://www.instagram.com"
    target="_blank"
    rel="noopener noreferrer"
  >
    <FontAwesomeIcon icon={faInstagram} size="2x" />
  </a>
  <a
    href="https://www.linkedin.com"
    target="_blank"
    rel="noopener noreferrer"
  >
    <FontAwesomeIcon icon={faLinkedin} size="2x" />
  </a>
  <a
    href="https://www.twitter.com"
    target="_blank"
    rel="noopener noreferrer"
  >
    <FontAwesomeIcon icon={faXTwitter} size="2x" />
  </a>
</div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 ProBrand. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;