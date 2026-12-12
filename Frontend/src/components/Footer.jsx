
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-about">
          <h2>EventNest</h2>
          <p>
            Discover exciting events, connect with people
            and create unforgettable memories.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/events">Events</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Email: support@eventnest.com</p>
          <p>Location: Madurai, Tamil Nadu</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 EventNest. All Rights Reserved.</p>
      </div>

    </footer>
  );
}

export default Footer;
