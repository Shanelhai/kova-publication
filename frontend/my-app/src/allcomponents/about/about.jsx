import React from "react";
import { Link } from "react-router-dom";
import "./about.css";
import Footer from "../footer/footer";

const About = () => {
  const pillars = [
    {
      number: "01",
      title: "Originality & Academic Integrity",
      description:
        "Every manuscript is developed and refined from the ground up with verified similarity checks and ethical paraphrasing.",
    },
    {
      number: "02",
      title: "Structured Scholarly Precision",
      description:
        "We organize arguments, literature reviews, methodologies, and findings into logical, coherent academic prose.",
    },
    {
      number: "03",
      title: "Strict Confidentiality",
      description:
        "Your research ideas, raw datasets, synopses, and draft files remain strictly protected and private at every stage.",
    },
    {
      number: "04",
      title: "Disciplined Timelines",
      description:
        "Clear project milestones and responsive communication ensure steady progress from initial outline to final delivery.",
    },
  ];

  const disciplines = [
    {
      title: "Engineering, Computing & Applied Sciences",
      detail:
        "Technical articles, system architectures, empirical studies, and postgraduate dissertations.",
    },
    {
      title: "Management, Commerce, Finance & Economics",
      detail:
        "Case analyses, market research papers, organizational studies, and doctoral theses.",
    },
    {
      title: "Life Sciences, Pharmacy & Healthcare Research",
      detail:
        "Structured literature reviews, clinical documentation, and scientific manuscript refinement.",
    },
    {
      title: "Social Sciences, Education & Humanities",
      detail:
        "Qualitative research writing, theoretical frameworks, critical reviews, and thesis compilation.",
    },
    {
      title: "Law, Public Policy & Interdisciplinary Studies",
      detail:
        "Policy briefs, comparative legal analyses, and multi-domain academic manuscripts.",
    },
    {
      title: "Citation & Formatting Compliance",
      detail:
        "Strict adherence to APA, IEEE, MLA, Chicago, Harvard, and university-specific style manuals.",
    },
  ];

  return (
  <>
    <div className="kova-about">
      {/* Page Hero */}
      <section className="about-hero">
        <div className="kova-container about-hero-content">
          <span className="kova-badge">About Kova Publication</span>
          <h1>
            Advancing Academic Clarity Through Precision Writing &amp; Research
            Support
          </h1>
          <p>
            Kova Publication partners with scholars, researchers, and
            academicians to transform complex research ideas, articles, and
            theses into coherent, original, and rigorously structured
            manuscripts.
          </p>
        </div>
      </section>

      {/* Who We Are + Mission & Vision */}
      <section className="about-story">
        <div className="kova-container about-story-grid">
          <div className="about-who-card">
            <span className="kova-subtag">Who We Are</span>
            <h2>Built for Scholars Who Value Rigor and Clarity</h2>
            <p>
              Kova Publication is a dedicated academic writing and manuscript
              refinement platform designed to support researchers at every
              stage of their writing journey.
            </p>
            <p>
              From early-stage research articles to multi-chapter theses and
              dissertations, we provide focused assistance in drafting,
              structural editing, formatting, and similarity reduction—helping
              authors present their findings with confidence and clarity.
            </p>
          </div>

          <div className="about-mv-stack">
            <div className="about-mv-card">
              <span className="about-mv-label">Our Mission</span>
              <h3>Removing Structural &amp; Editorial Bottlenecks</h3>
              <p>
                To empower researchers by delivering clear, original, and
                well-crafted manuscripts that uphold high academic standards
                while maintaining complete confidentiality.
              </p>
            </div>

            <div className="about-mv-card">
              <span className="about-mv-label">Our Vision</span>
              <h3>A Trusted Partner Across Research Disciplines</h3>
              <p>
                To stand as a dependable academic writing partner recognized for
                intellectual rigor, transparent collaboration, and consistent
                editorial quality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="about-pillars">
        <div className="kova-container">
          <div className="kova-section-head">
            <span className="kova-subtag">Our Standards</span>
            <h2>What Defines Our Work</h2>
            <p>
              Four foundational principles guiding every article, thesis, and
              editorial review at Kova Publication.
            </p>
          </div>

          <div className="about-pillars-grid">
            {pillars.map((item) => (
              <div className="about-pillar-card" key={item.number}>
                <span className="about-pillar-num">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Disciplines & Research Areas */}
      <section className="about-disciplines">
        <div className="kova-container">
          <div className="kova-section-head">
            <span className="kova-subtag">Domain Coverage</span>
            <h2>Disciplines &amp; Research Areas We Support</h2>
            <p>
              Tailored academic writing and structural editing aligned with the
              conventions of your field.
            </p>
          </div>

          <div className="about-disciplines-grid">
            {disciplines.map((area, index) => (
              <div className="about-discipline-card" key={index}>
                <h3>{area.title}</h3>
                <p>{area.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="about-cta">
        <div className="kova-container about-cta-box">
          <div className="about-cta-text">
            <h2>Have a Research Article or Thesis in Progress?</h2>
            <p>
              Share your topic, draft, or guidelines with Kova Publication and
              collaborate with a team focused on academic precision.
            </p>
          </div>
          <div className="about-cta-actions">
            <Link to="/manuscript" className="kova-btn kova-btn-light">
              Submit Your Manuscript
            </Link>
            <Link to="/services" className="kova-btn kova-btn-outline-light">
              View Services
            </Link>
          </div>
        </div>
      </section>
    </div>
    <Footer/>
  </>
  );
};

export default About;