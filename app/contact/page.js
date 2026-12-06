"use client"; // Needed for client-side interactivity like useState

import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thanks for contacting CookNest! We'll get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="page contact-page">
      <h1>Contact Us 📩</h1>
      <p>Got questions, suggestions, or feedback? We’d love to hear from the CookNest community!</p>

      {/* Team info box */}
      <div
        style={{
          maxWidth: "500px",
          margin: "20px auto",
          padding: "20px",
          borderRadius: "10px",
          backgroundColor: "#fff",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          textAlign: "center",
        }}
      >
        <h3 style={{ color: "#e67e22", marginBottom: "10px" }}>CookNest Team</h3>
        <p>Muhammad Hassam, Muhammad Talha &amp; Muhammad Daud</p>
        <p>
          📧{" "}
          <a href="mailto:24011519-192@uog.edu.pk" style={{ color: "#e67e22" }}>
            24011519-192@uog.edu.pk
          </a>
        </p>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label>Name</label>
        <input
          type="text"
          name="name"
          placeholder="Your name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          placeholder="Your email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label>Message</label>
        <textarea
          name="message"
          placeholder="Your message"
          value={formData.message}
          onChange={handleChange}
          rows="5"
          required
        ></textarea>

        <button type="submit">Send Message</button>
      </form>
    </div>
  );
}