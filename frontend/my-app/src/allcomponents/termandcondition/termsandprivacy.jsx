import React from "react";
import "./legalpage.css";
import Footer from "../footer/footer";

const TermsandPrivacy = () => {
  return (
   <>
    <div className="legal-page">
      <div className="legal-box">
        <span className="legal-tag">Legal & Data Protection</span>
        <h1 className="legal-heading">Terms of Service & Privacy Policy</h1>
        <p className="legal-sub">Effective Date: December 2026 • YourPublisher</p>

        <div className="legal-block">
          <h3>1. Strict Manuscript Confidentiality</h3>
          <p>
            All uploaded research articles, PhD thesis drafts, datasets, and patent documents remain 100%
            confidential. YourPublisher never shares, sells, or publicly discloses your unpublished work.
          </p>
        </div>

        <div className="legal-block">
          <h3>2. Personal Information & Tracking ID</h3>
          <p>
            We collect your name, email address, and phone number solely to generate your unique Tracking ID,
            deliver live status updates, and communicate editorial feedback.
          </p>
        </div>

        <div className="legal-block">
          <h3>3. Refund & Service Terms</h3>
          <p>
            All writing, proofreading, and publication support services are intended to assist scholars in
            preparing original academic work. Final acceptance decisions rest solely with independent indexed
            publication platforms.
          </p>
        </div>
      </div>
    </div>
    <Footer/>
   </>
  );
};

export default TermsandPrivacy;
