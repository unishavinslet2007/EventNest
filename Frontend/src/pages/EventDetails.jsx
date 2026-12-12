
import { useParams, Link } from "react-router-dom";

import music from "../assets/music.jpg";
import tech from "../assets/tech.jpg";
import business from "../assets/business.jpg";

function EventDetails() {
  const { id } = useParams();

  const events = [
    {
      id: "1",
      title: "Music Festival",
      category: "Entertainment",
      date: "December 20, 2026",
      time: "6:00 PM",
      location: "Chennai",
      price: 499,
      image: music,
      description:
        "Enjoy an amazing music festival with exciting performances and unforgettable moments."
    },
    {
      id: "2",
      title: "Tech Conference",
      category: "Technology",
      date: "December 22, 2026",
      time: "10:00 AM",
      location: "Bengaluru",
      price: 799,
      image: tech,
      description:
        "Explore new technology, innovations and connect with technology enthusiasts."
    },
    {
      id: "3",
      title: "Business Summit",
      category: "Business",
      date: "December 25, 2026",
      time: "9:00 AM",
      location: "Madurai",
      price: 599,
      image: business,
      description:
        "Connect with business professionals and learn about new business opportunities."
    }
  ];

  const event = events.find((item) => item.id === id);

  if (!event) {
    return (
      <div className="details-container">
        <h1>Event Not Found</h1>
        <Link to="/events">Back to Events</Link>
      </div>
    );
  }

  return (
    <div className="details-container">
      <img src={event.image} alt={event.title} />

      <h1>{event.title}</h1>

      <p><strong>Category:</strong> {event.category}</p>
      <p><strong>Date:</strong> {event.date}</p>
      <p><strong>Time:</strong> {event.time}</p>
      <p><strong>Location:</strong> {event.location}</p>
      <p><strong>Ticket Price:</strong> ₹{event.price}</p>

      <p>{event.description}</p>

      <Link to={`/booking/${event.id}`}>
        Book Now
      </Link>

      <Link to="/events">
        Back to Events
      </Link>
    </div>
  );
}

export default EventDetails;
