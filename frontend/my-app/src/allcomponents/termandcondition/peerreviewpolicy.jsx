import React from "react";
import "./legalpage.css";
import Footer from "../footer/footer";

const PeerreviewPolicy = () => {
  return (
   <>
    <div className="legal-page">
      <div className="legal-box">
        <span className="legal-tag">Quality Assurance</span>
        <h1 className="legal-heading">Peer Review Policy</h1>
        <p className="legal-sub">Effective Date: December 2026 • YourPublisher</p>

        <div className="legal-block">
          <h3>1. Pre-Submission Technical Screening</h3>
          <p>
            Every article or thesis draft submitted to YourPublisher undergoes an internal technical screening
            to evaluate structure, methodology clarity, citation accuracy, and language quality prior to external
            submission.
          </p>
        </div>

        <div className="legal-block">
          <h3>2. Double-Blind Peer Review Preparation</h3>
          <p>
            We assist authors in preparing anonymized manuscripts that meet international double-blind peer
            review standards, ensuring unbiased evaluation by subject-matter experts.
          </p>
        </div>

        <div className="legal-block">
          <h3>3. Reviewer Revision & Response Support</h3>
          <p>
            Our editorial specialists help authors address reviewer feedback constructively by drafting clear,
            point-by-point response letters and refining technical sections until acceptance.
          </p>
        </div>
      </div>
    </div>
    <Footer/>
   </>
  );
};

export default PeerreviewPolicy;
