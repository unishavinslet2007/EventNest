
import { Link } from "react-router-dom";
import music from "../assets/music.jpg";
import tech from "../assets/tech.jpg";
import business from "../assets/business.jpg";

function Home() {
  const events = [
    {
      title: "Music Festival",
      category: "Entertainment",
      date: "December 20, 2026",
      location: "Chennai",
      price: "₹499",
      image: music
    },
    {
      title: "Tech Conference",
      category: "Technology",
      date: "December 22, 2026",
      location: "Bengaluru",
      price: "₹799",
      image: tech
    },
    {
      title: "Business Summit",
      category: "Business",
      date: "December 25, 2026",
      location: "Madurai",
      price: "₹599",
      image: business
    }
  ];

  return (
    <div className="home-page">

      {/* HERO SECTION */}
      <section className="home-hero">
        <div className="home-hero-content">
          <span className="hero-tag">
            DISCOVER • CONNECT • CELEBRATE
          </span>

          <h1>
            Make Every Moment
            <br />
            <span>Memorable</span>
          </h1>

          <p>
            Discover exciting events, connect with people
            and create unforgettable memories.
          </p>

          <Link to="/events">
            <button className="explore-btn">
              Explore Events →
            </button>
          </Link>
        </div>
      </section>

      {/* CATEGORIES SECTION */}
      <section className="features-section">
        <h2>Discover Amazing Events</h2>
        <p>Find experiences that match your interests.</p>

        <div className="feature-container">
          <div className="feature-box">
            <h3>Entertainment</h3>
            <p>Music festivals and live shows.</p>
          </div>

          <div className="feature-box">
            <h3>Technology</h3>
            <p>Tech conferences and workshops.</p>
          </div>

          <div className="feature-box">
            <h3>Business</h3>
            <p>Business summits and networking.</p>
          </div>
        </div>
      </section>

      {/* FEATURED EVENTS */}
      <section className="featured-section">
        <div className="section-heading">
          <div>
            <h2>Featured Events</h2>
            <p>Explore our popular upcoming events.</p>
          </div>

          <Link to="/events">View All Events →</Link>
        </div>

        <div className="event-container">
          {events.map((event, index) => (
            <div className="event-card" key={index}>
              <img
                src={event.image}
                alt={event.title}
                className="event-image"
              />

              <span>{event.category}</span>
              <h3>{event.title}</h3>
              <p>{event.date}</p>
              <p>{event.location}</p>
              <h4>{event.price}</h4>

              <Link to="/events">
                <button>Explore Event</button>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="why-section">
        <h2>Why Choose EventNest?</h2>

        <div className="why-container">
          <div>
            <h3>Easy Discovery</h3>
            <p>Find exciting events in one place.</p>
          </div>

          <div>
            <h3>Simple Booking</h3>
            <p>Enjoy a smooth event booking experience.</p>
          </div>

          <div>
            <h3>Great Experiences</h3>
            <p>Create memories through amazing events.</p>
          </div>
        </div>
      </section>

      {/* FINAL SECTION */}
      <section className="home-cta">
        <h2>Ready for Your Next Experience?</h2>
        <p>Explore events and make your moments memorable.</p>

        <Link to="/events">
          <button>Find Events</button>
        </Link>
      </section>

    </div>
  );
}

export default Home;
