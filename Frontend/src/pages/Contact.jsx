

import { useState } from "react";
import music from "../assets/music.jpg";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Thank you for contacting EventNest!");

    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  return (
    <div className="contact-page">

      <section className="contact-hero">
        <h1>Contact Us</h1>
        <p>We would love to hear from you!</p>
      </section>

      <section className="contact-container">

        <div className="contact-info">
          <img src={music} alt="EventNest" />

          <h2>Get In Touch</h2>

          <p>
            Have questions or need assistance?
            Contact our team. We are happy to help!
          </p>

          <div className="contact-item">
            <h3>Email</h3>
            <p>support@eventnest.com</p>
          </div>

          <div className="contact-item">
            <h3>Location</h3>
            <p>Madurai, Tamil Nadu, India</p>
          </div>

          <div className="contact-item">
            <h3>Working Hours</h3>
            <p>Monday - Saturday</p>
            <p>9:00 AM - 6:00 PM</p>
          </div>
        </div>

        <div className="contact-form-box">
          <h2>Send Us a Message</h2>
          <p>Fill out the form below to reach us.</p>

          <form onSubmit={handleSubmit}>

            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Subject</label>
            <input
              type="text"
              placeholder="Enter subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
            />

            <label>Message</label>
            <textarea
              placeholder="Write your message here..."
              rows="5"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />

            <button type="submit">Send Message</button>

          </form>
        </div>

      </section>
    </div>
  );
}

export default Contact;
