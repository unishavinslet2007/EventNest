
import { useState } from "react";
import { Link } from "react-router-dom";

import music from "../assets/music.jpg";
import tech from "../assets/tech.jpg";
import business from "../assets/business.jpg";

function Events() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const events = [
    {
      id: 1,
      title: "Music Festival",
      category: "Entertainment",
      date: "December 20, 2026",
      location: "Chennai",
      price: "₹499",
      image: music,
      description: "Enjoy an amazing music festival."
    },
    {
      id: 2,
      title: "Tech Conference",
      category: "Technology",
      date: "December 22, 2026",
      location: "Bengaluru",
      price: "₹799",
      image: tech,
      description: "Explore new technology and innovations."
    },
    {
      id: 3,
      title: "Business Summit",
      category: "Business",
      date: "December 25, 2026",
      location: "Madurai",
      price: "₹599",
      image: business,
      description: "Connect with business professionals."
    }
  ];

  const filteredEvents = events.filter((event) => {
    const matchesSearch = event.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || event.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="events-page">

      <section className="events-hero">
        <h1>Explore Events</h1>
        <p>Find exciting events and create memories.</p>
      </section>

      <section className="events-section">

        <div className="event-filters">
          <input
            type="text"
            placeholder="Search events..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Technology">Technology</option>
            <option value="Business">Business</option>
          </select>
        </div>

        <div className="event-container">
          {filteredEvents.length > 0 ? (
            filteredEvents.map((event) => (
              <div className="event-card" key={event.id}>

                <img
                  className="event-image"
                  src={event.image}
                  alt={event.title}
                />

                <div className="event-info">
                  <span>{event.category}</span>
                  <h3>{event.title}</h3>
                  <p>{event.date}</p>
                  <p>{event.location}</p>
                  <h4>{event.price}</h4>

                  <Link to={`/events/${event.id}`}>
                    View Details
                  </Link>
                </div>

              </div>
            ))
          ) : (
            <p>No events found.</p>
          )}
        </div>

      </section>
    </div>
  );
}

export default Events;
