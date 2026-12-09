import React, { useState } from "react";
import "./contact.css";
import Footer from "../footer/footer";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg("");
    setErrorMsg("");

    try {
      const res = await fetch("https://kova-publication.onrender.com/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        setSuccessMsg(data.message || "Message sent successfully ✅");
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        setErrorMsg(data.error || "Failed to send message ❌");
      }
    } catch (err) {
      setErrorMsg("Something went wrong ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
   <>
    <section className="contact-page">
      <div className="contact-container">
        {/* Left Column: Editorial Heading, Description & Contact Details */}
        <div className="contact-info">
          <h1 className="contact-heading">Get in Touch with Us</h1>
          <p className="contact-subtext">
            Feel free to reach out for help with your publications,{" "}
            <strong>Article writing</strong>, or <strong>Article Publication</strong>.
          </p>

          <ul className="contact-details-list">
            <li className="contact-detail-item">
              <span className="contact-icon-badge" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="contact-svg">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <polyline points="3,7 12,13 21,7" />
                </svg>
              </span>
              <a href="mailto:support@sashaanpublication.com" className="contact-detail-text">
                kovapublication@gmail.com
              </a>
            </li>

            <li className="contact-detail-item">
              <span className="contact-icon-badge" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="contact-svg">
                  <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
                  <circle cx="12" cy="9.5" r="2.3" />
                </svg>
              </span>
              <span className="contact-detail-text">
                Dehradun, Uttarakhand – 248001, India
              </span>
            </li>

            <li className="contact-detail-item">
              <span className="contact-icon-badge" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="contact-svg">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </span>
              <a href="tel:+917088813650" className="contact-detail-text">
                +91 7088813650
              </a>
            </li>
          </ul>
        </div>

        {/* Right Column: Stitched Tactile Form Card */}
        <div className="contact-card-outer">
          <form className="contact-card-inner" onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="contact-name">Full Name</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row-two">
              <div className="form-field">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-phone">Phone Number</label>
                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="4"
                placeholder="Write your message here"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            {errorMsg && <p className="contact-feedback error">{errorMsg}</p>}
            {successMsg && <p className="contact-feedback success">{successMsg}</p>}

            <button
              type="submit"
              className="contact-submit-btn"
              disabled={loading}
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
    <Footer/>
   </>
  );
};

export default Contact;
