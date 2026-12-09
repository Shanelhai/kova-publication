import React from "react";
import "./legalpage.css";
import Footer from "../footer/footer";

const PublicationEthics = () => {
  return (
  <>
    <div className="legal-page">
      <div className="legal-box">
        <span className="legal-tag">Academic Integrity</span>
        <h1 className="legal-heading">Publication Ethics & Malpractice Statement</h1>
        <p className="legal-sub">Effective Date: December 2026 • YourPublisher</p>

        <div className="legal-block">
          <h3>1. Ethical Authorship</h3>
          <p>
            All listed authors must have made genuine intellectual contributions to the research article or
            thesis. Guest or ghost authorship practices are strictly discouraged.
          </p>
        </div>

        <div className="legal-block">
          <h3>2. Data Integrity & Originality</h3>
          <p>
            Fabrication, falsification, or manipulation of research data, figures, or results is strictly
            prohibited. All manuscripts must present authentic, original findings.
          </p>
        </div>

        <div className="legal-block">
          <h3>3. No Simultaneous Submissions</h3>
          <p>
            Authors must ensure that their manuscript is not under active consideration by another publication
            platform at the same time, and any funding sources or conflicts of interest are transparently disclosed.
          </p>
        </div>
      </div>
    </div>
    <Footer/>
  </>
  );
};

export default PublicationEthics;
