import React, { useState } from "react";
import axios from "axios";
import "./legalpage.css";
import Footer from "../footer/footer";

const Feedback = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("Article Publication");
  const [rating, setRating] = useState("5 Stars - Excellent");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState({ loading: false, ok: "", err: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, ok: "", err: "" });

    try {
      const fullMessage = `[FEEDBACK | ${rating} | Service: ${service}] ${message}`;
      await axios.post("https://kova-publication.onrender.com/api/public/contact", {
        name,
        email,
        message: fullMessage,
      });

      setStatus({ loading: false, ok: "Thank you! Your feedback has been submitted.", err: "" });
      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      setStatus({ loading: false, ok: "", err: "Failed to submit feedback. Please try again." });
    }
  };

  return (
  <>
    <div className="legal-page">
      <div className="legal-box" style={{ maxWidth: "600px" }}>
        <span className="legal-tag">Author Experience</span>
        <h1 className="legal-heading">Share Your Feedback</h1>
        <p className="legal-sub">Tell us about your experience with YourPublisher.</p>

        {status.ok && <div className="msg-ok">{status.ok}</div>}
        {status.err && <div className="msg-err">{status.err}</div>}

        <form onSubmit={handleSubmit} className="fb-form">
          <div className="fb-field">
            <label>Full Name *</label>
            <input
              type="text"
              required
              placeholder="e.g., Dr. Rahul Sharma"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="fb-field">
            <label>Email Address *</label>
            <input
              type="email"
              required
              placeholder="rahul@university.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="fb-row-2">
            <div className="fb-field">
              <label>Service Availed</label>
              <select value={service} onChange={(e) => setService(e.target.value)}>
                <option value="Article & Thesis Writing">Article & Thesis Writing</option>
                <option value="Article Publication">Article Publication</option>
                <option value="Article Editing & Proofreading">Article Editing & Proofreading</option>
                <option value="Plagiarism Removal Support">Plagiarism Removal Support</option>
                <option value="Patent Support">Patent Support</option>
              </select>
            </div>

            <div className="fb-field">
              <label>Rating</label>
              <select value={rating} onChange={(e) => setRating(e.target.value)}>
                <option value="5 Stars - Excellent">⭐⭐⭐⭐⭐ Excellent</option>
                <option value="4 Stars - Very Good">⭐⭐⭐⭐ Very Good</option>
                <option value="3 Stars - Good">⭐⭐⭐ Good</option>
                <option value="2 Stars - Fair">⭐⭐ Fair</option>
              </select>
            </div>
          </div>

          <div className="fb-field">
            <label>Your Feedback *</label>
            <textarea
              rows="4"
              required
              placeholder="Write your comments or suggestions..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <button type="submit" className="fb-btn" disabled={status.loading}>
            {status.loading ? "Submitting..." : "Submit Feedback"}
          </button>
        </form>
      </div>
    </div>
    <Footer/>
  </>
  );
};

export default Feedback;
