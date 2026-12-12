import { useParams, Link } from "react-router-dom";

function Booking() {
  const { id } = useParams();

  const events = [
    { id: "1", title: "Music Festival", price: 499 },
    { id: "2", title: "Tech Conference", price: 799 },
    { id: "3", title: "Business Summit", price: 599 }
  ];

  const event = events.find((item) => item.id === id);

  if (!event) {
    return <h2>Event not found</h2>;
  }

  return (
    <div className="booking-page">
      <div className="booking-card">
        <h1>Book Your Event</h1>
        <h2>{event.title}</h2>
        <p>Ticket Price: ₹{event.price}</p>

        <form onSubmit={(e) => {
          e.preventDefault();
          alert("Booking page demo completed!");
        }}>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <input type="number" placeholder="Number of Tickets" min="1" required />

          <button type="submit">Confirm Booking</button>
        </form>

        <Link to={`/events/${id}`}>Back to Event</Link>
      </div>
    </div>
  );
}

export default Booking;