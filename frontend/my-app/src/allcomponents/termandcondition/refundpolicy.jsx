import React from "react";
import "./legalpage.css";
import Footer from "../footer/footer";

const RefundPolicy = () => {
  return (
   <>
    <div className="legal-page">
      <div className="legal-box">
        <span className="legal-tag">Billing & Cancellation</span>
        <h1 className="legal-heading">Refund & Cancellation Policy</h1>
        <p className="legal-sub">Effective Date: December 2026 • YourPublisher</p>

        <div className="legal-block">
          <h3>1. Order Cancellation Window</h3>
          <p>
            Authors may request a cancellation within 24 hours of submitting an article writing, editing,
            plagiarism removal, or publication support request, provided the work has not yet been assigned
            to an academic specialist.
          </p>
        </div>

        <div className="legal-block">
          <h3>2. Full & Partial Refund Eligibility</h3>
          <p>
            A 100% refund is issued if YourPublisher is unable to initiate your requested service. Once drafting,
            plagiarism reduction, or submission processing has started, any eligible refund is calculated strictly
            based on the uncompleted milestones.
          </p>
        </div>

        <div className="legal-block">
          <h3>3. Publication Acceptance Disclaimer</h3>
          <p>
            Final acceptance decisions rest solely with independent indexed publication platforms. Our service
            fees cover professional writing, formatting, plagiarism correction, and submission assistance.
          </p>
        </div>
      </div>
    </div>
    <Footer/>
   </>
  );
};

export default RefundPolicy;
