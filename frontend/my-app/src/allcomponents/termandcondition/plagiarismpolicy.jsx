import React from "react";
import "./legalpage.css";
import Footer from "../footer/footer";

const PlagiarismPolicy = () => {
  return (
  <>
    <div className="legal-page">
      <div className="legal-box">
        <span className="legal-tag">Originality Standards</span>
        <h1 className="legal-heading">Plagiarism Policy</h1>
        <p className="legal-sub">Effective Date: December 2026 • YourPublisher</p>

        <div className="legal-block">
          <h3>1. Zero-Tolerance for Plagiarism</h3>
          <p>
            YourPublisher strictly follows international anti-plagiarism guidelines. Every research article and
            thesis processed through our platform undergoes comprehensive similarity screening before submission.
          </p>
        </div>

        <div className="legal-block">
          <h3>2. Acceptable Similarity Threshold (Below 10%)</h3>
          <p>
            We ensure manuscripts maintain a similarity index below 10% (excluding references and standard
            terminology), aligning with Scopus, Web of Science, and UGC-CARE publication requirements.
          </p>
        </div>

        <div className="legal-block">
          <h3>3. Ethical Paraphrasing & Proper Attribution</h3>
          <p>
            Our plagiarism removal support relies on genuine academic rewriting, accurate source attribution, and
            standard citation formatting rather than automated text spinning.
          </p>
        </div>
      </div>
    </div>
    <Footer/>
  </>
  );
};

export default PlagiarismPolicy;
