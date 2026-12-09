import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./home.css";
import Footer from "../footer/footer";

const Home = () => {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);

  const services = [
    {
      title: "Research Article Writing",
      description:
        "Original research papers, review articles, and structured case studies crafted from scratch or developed from your research notes.",
    },
    {
      title: "Thesis & Dissertation Writing",
      description:
        "End-to-end assistance from topic refinement and synopsis drafting to chapter-wise writing and final thesis compilation.",
    },
    {
      title: "Editing & Proofreading",
      description:
        "Refining grammar, scholarly tone, logical flow, and citation formatting across APA, IEEE, MLA, and Chicago guidelines.",
    },
    {
      title: "Plagiarism Check & Removal",
      description:
        "Comprehensive similarity verification and careful ethical rewriting to deliver clean, original academic documents.",
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Share Your Requirement",
      detail:
        "Submit your topic, outline, draft, or formatting guidelines through our Manuscript submission page.",
    },
    {
      number: "02",
      title: "Scope & Timeline Review",
      detail:
        "We evaluate your subject area, word count, and deadline to confirm a clear plan and schedule.",
    },
    {
      number: "03",
      title: "Writing & Refinement",
      detail:
        "Our academic writers draft, structure, and polish your article or thesis with regular progress updates.",
    },
    {
      number: "04",
      title: "Final Delivery",
      detail:
        "Receive clean, formatted, and original files ready for your academic review or submission.",
    },
  ];

  return (
   <>
    <div className="kova-home">
      {/* Hero Section */}
      <section className="kova-hero">
        <div className="kova-container kova-hero-content">
          <span className="kova-badge">Kova Publication</span>
          <h1>Empowering Researchers. Elevating Every Manuscript.</h1>
          <p>
            Kova Publication is dedicated to shaping your research articles and
            theses into clear, original, and well-structured academic work
            through careful drafting, precision editing, and thorough plagiarism
            refinement.
          </p>
          <div className="kova-hero-actions">
            <button
              type="button"
              className="kova-btn kova-btn-primary"
              onClick={() => navigate("/manuscript")}
            >
              Submit Manuscript
            </button>
            <Link to="/services" className="kova-btn kova-btn-secondary">
              Explore Services
            </Link>
          </div>
        </div>
      </section>

      {/* Trust & Quality Strip */}
      <section className="kova-highlights">
        <div className="kova-container kova-highlights-grid">
          <div className="kova-highlight-item">
            <h3>Original &amp; Structured</h3>
            <p>Clear academic structure aligned with your university rules.</p>
          </div>
          <div className="kova-highlight-item">
            <h3>Strict Confidentiality</h3>
            <p>Your topics, drafts, and datasets stay completely private.</p>
          </div>
          <div className="kova-highlight-item">
            <h3>Subject-Aligned</h3>
            <p>Support tailored to your specific field and academic level.</p>
          </div>
          <div className="kova-highlight-item">
            <h3>Timely Updates</h3>
            <p>Clear milestones, steady progress, and revision support.</p>
          </div>
        </div>
      </section>

      {/* Core Services Section */}
      <section className="kova-services">
        <div className="kova-container">
          <div className="kova-section-head">
            <span className="kova-subtag">What We Do</span>
            <h2>Core Academic Writing Services</h2>
            <p>
              Focused support to help you draft, structure, and polish your
              research work with confidence.
            </p>
          </div>

          <div className="kova-services-grid">
            {services.map((service, index) => (
              <div className="kova-service-card" key={index}>
                <span className="kova-card-index">0{index + 1}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <Link to="/services" className="kova-card-link">
                  Learn More &rarr;
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work Section */}
      <section className="kova-process">
        <div className="kova-container">
          <div className="kova-section-head">
            <span className="kova-subtag">Workflow</span>
            <h2>How Kova Publication Works</h2>
            <p>A transparent four-step process from idea to final document.</p>
          </div>

          <div className="kova-steps-grid">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className={`kova-step-card ${
                  activeStep === index ? "active" : ""
                }`}
                onClick={() => setActiveStep(index)}
              >
                <span className="kova-step-num">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="kova-cta">
        <div className="kova-container kova-cta-box">
          <div className="kova-cta-text">
            <h2>Ready to Move Your Research Forward?</h2>
            <p>
              Share your topic, draft, or project requirements with Kova
              Publication and get dedicated academic writing support.
            </p>
          </div>
          <div className="kova-cta-action">
            <Link to="/manuscript" className="kova-btn kova-btn-light">
              Submit Your Manuscript
            </Link>
          </div>
        </div>
      </section>
    </div>
    <Footer/>
   </>
  );
};

export default Home;