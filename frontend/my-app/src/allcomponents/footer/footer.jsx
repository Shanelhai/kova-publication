import React from "react";
import { Link } from "react-router-dom";
import "./footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="kova-footer">
      <div className="kova-footer-inner">
        <div className="kova-footer-top">
          {/* Column 1: Brand & Social Icons */}
          <div className="kova-footer-col kova-brand-col">
            <Link to="/" className="kova-footer-logo">
              Kova Publication
            </Link>
            <p className="kova-footer-about">
              Academic writing, thesis and dissertation support, manuscript
              refinement, and article publication assistance for researchers.
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div className="kova-footer-col">
            <h3 className="kova-footer-heading">Navigation</h3>
            <ul className="kova-footer-list">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/manuscript">Manuscript</Link></li>
              <li><Link to="/trackpaper">Track Paper</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="kova-footer-col">
            <h3 className="kova-footer-heading">Services</h3>
            <ul className="kova-footer-list">
              <li><Link to="/services">Article Publication</Link></li>
              <li><Link to="/services">Research Article Writing</Link></li>
              <li><Link to="/services">Thesis &amp; Dissertation Writing</Link></li>
              <li><Link to="/services">Editing &amp; Plagiarism Support</Link></li>
            </ul>
          </div>

          {/* Column 4: Policies & Feedback */}
          <div className="kova-footer-col">
            <h3 className="kova-footer-heading">Policies &amp; Support</h3>
            <ul className="kova-footer-list">
              <li><Link to="/publicationethics">Publication Ethics</Link></li>
              <li><Link to="/peerreviewpolicy">Peer Review Policy</Link></li>
              <li><Link to="/plagiarismpolicy">Plagiarism Policy</Link></li>
              <li><Link to="/refundpolicy">Refund Policy</Link></li>
              <li><Link to="/termsandprivacy">Terms &amp; Privacy</Link></li>
              <li><Link to="/feedback">Author Feedback</Link></li>
            </ul>
          </div>

          {/* Column 5: Direct Contact */}
          <div className="kova-footer-col kova-contact-col">
            <h3 className="kova-footer-heading">Contact</h3>
            <ul className="kova-footer-contact-list">
              <li>
                <a
                  href="mailto:submit@kovapublication.com"
                  className="kova-contact-link"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="kova-contact-svg"
                    aria-hidden="true"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="M3 7l9 6 9-6" />
                  </svg>
                  <span>submit@kovapublication.com</span>
                </a>
              </li>
              <li>
                <a
                  href="https://web.whatsapp.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="kova-contact-link"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="kova-contact-svg"
                    aria-hidden="true"
                  >
                    <path d="M20.5 11.8a8.5 8.5 0 0 1-12.7 7.4L3 20.5l1.4-4.6a8.5 8.5 0 1 1 16.1-4.1z" />
                  </svg>
                  <span>7088813650</span>
                </a>
              </li>
              <li className="kova-hours-row">
                <svg
                  viewBox="0 0 24 24"
                  className="kova-contact-svg"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
                <span>Mon – Sat, 9:30 AM – 6:30 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="kova-footer-bottom">
          <p>&copy; {currentYear} Kova Publication. All rights reserved.</p>
          <p>Research Articles, Theses &amp; Publication Support</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;