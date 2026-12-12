
import { Link } from "react-router-dom";
import business from "../assets/business.jpg";

function About() {
  return (
    <div className="about-page">

      <section className="about-hero">
        <h1>About EventNest</h1>
        <p>Creating memorable experiences, one event at a time.</p>
      </section>

      <section className="about-intro">
        <div className="about-image">
          <img src={business} alt="EventNest events" />
        </div>

        <div className="about-content">
          <span>WHO WE ARE</span>
          <h2>Welcome to EventNest</h2>

          <p>
            EventNest is an online event management platform
            designed to help people discover and explore
            exciting events in one place.
          </p>

          <p>
            From music festivals to technology conferences
            and business summits, we make event discovery
            simple and convenient.
          </p>

          <Link to="/events">
            <button>Explore Events</button>
          </Link>
        </div>
      </section>

      <section className="about-mission">
        <h2>Our Mission</h2>
        <p>
          Our mission is to connect people with amazing
          experiences through a simple and user-friendly
          event platform.
        </p>
      </section>

      <section className="about-values">
        <h2>What Makes Us Special?</h2>

        <div className="values-container">
          <div>
            <h3>Easy Discovery</h3>
            <p>Discover different events in one platform.</p>
          </div>

          <div>
            <h3>User Friendly</h3>
            <p>Enjoy a simple and convenient experience.</p>
          </div>

          <div>
            <h3>Memorable Moments</h3>
            <p>Find events that create wonderful memories.</p>
          </div>
        </div>
      </section>

    </div>
  );
}

export default About;
