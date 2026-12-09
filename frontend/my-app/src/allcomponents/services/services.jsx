import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./services.css";
import Footer from "../footer/footer";

const Services = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("all");

  const coreServices = [
    {
      id: "article-publication",
      category: "publication",
      tag: "Core Service 01",
      title: "Article Publication Support",
      summary:
        "Dedicated assistance for publishing research articles—without book publishing—from manuscript preparation to submission readiness.",
      points: [
        "Manuscript structure and formatting as per target guidelines",
        "Reference and citation alignment (APA, IEEE, MLA, Chicago, Harvard)",
        "Support with revision responses and pre-submission readiness",
      ],
    },
    {
      id: "article-writing",
      category: "writing",
      tag: "Core Service 02",
      title: "Research Article Writing",
      summary:
        "Original research papers, review articles, and structured scholarly papers crafted from your topic, notes, or study findings.",
      points: [
        "Clear abstract, introduction, methodology, results, and discussion flow",
        "Structured review and analytical articles across disciplines",
        "Academic tone tailored to research expectations",
      ],
    },
    {
      id: "thesis-writing",
      category: "writing",
      tag: "Core Service 03",
      title: "Thesis & Dissertation Writing",
      summary:
        "Complete, chapter-wise writing and structuring support for academic theses and dissertations from outline to final draft.",
      points: [
        "Topic framing, synopsis/proposal structure, and chapter planning",
        "Literature review organization, methodology, and chapter drafting",
        "Consistent formatting and cohesive compilation across chapters",
      ],
    },
    {
      id: "editing-plagiarism",
      category: "refinement",
      tag: "Supporting Service 04",
      title: "Editing, Proofreading & Plagiarism Refinement",
      summary:
        "Language polishing, structural clarity, and ethical similarity reduction for articles and theses prior to submission.",
      points: [
        "Grammar, academic phrasing, and logical transition improvement",
        "Similarity checking and careful rewriting to preserve originality",
        "Clean, consistent headings, tables, and reference lists",
      ],
    },
  ];

  const categories = [
    { key: "all", label: "All Services" },
    { key: "publication", label: "Article Publication" },
    { key: "writing", label: "Article & Thesis Writing" },
    { key: "refinement", label: "Editing & Plagiarism" },
  ];

  const filteredServices =
    selectedCategory === "all"
      ? coreServices
      : coreServices.filter((item) => item.category === selectedCategory);

  return (
   <>
    <div className="kova-services-page">
      {/* Hero Section */}
      <section className="srv-hero">
        <div className="kova-container srv-hero-content">
          <span className="kova-badge">Kova Publication Services</span>
          <h1>Article Publication, Article Writing &amp; Thesis Writing</h1>
          <p>
            Focused academic support built around article publication, research
            article writing, and thesis writing—without book publishing.
          </p>
          <div className="srv-hero-actions">
            <button
              type="button"
              className="kova-btn kova-btn-primary"
              onClick={() => navigate("/manuscript")}
            >
              Submit Your Manuscript
            </button>
            <Link to="/contact" className="kova-btn kova-btn-secondary">
              Discuss Your Requirement
            </Link>
          </div>
        </div>
      </section>

      {/* Scope Clarity Note */}
      <section className="srv-scope-strip">
        <div className="kova-container srv-scope-box">
          <div>
            <span className="kova-subtag">Clear Scope</span>
            <h2>Focused Strictly on Articles &amp; Theses</h2>
          </div>
          <p>
            We do not offer book publishing. Our work centers on helping
            researchers write research articles and theses, refine drafts, and
            prepare articles for publication.
          </p>
        </div>
      </section>

      {/* Filter & Service Cards */}
      <section className="srv-list-section">
        <div className="kova-container">
          <div className="srv-filter-bar" role="tablist" aria-label="Service categories">
            {categories.map((cat) => (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.key}
                className={`srv-filter-btn ${
                  selectedCategory === cat.key ? "active" : ""
                }`}
                onClick={() => setSelectedCategory(cat.key)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="srv-grid">
            {filteredServices.map((service) => (
              <article className="srv-card" key={service.id} id={service.id}>
                <span className="srv-card-tag">{service.tag}</span>
                <h3>{service.title}</h3>
                <p className="srv-card-summary">{service.summary}</p>
                <ul className="srv-points">
                  {service.points.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
                <div className="srv-card-footer">
                  <Link to="/manuscript" className="srv-card-cta">
                    Start With This Service &rarr;
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="srv-cta">
        <div className="kova-container srv-cta-box">
          <div className="srv-cta-text">
            <h2>Need an Article Written, Published, or a Thesis Drafted?</h2>
            <p>
              Share your topic, draft, or target timeline on the Manuscript page
              to get started with Kova Publication.
            </p>
          </div>
          <div className="srv-cta-actions">
            <Link to="/manuscript" className="kova-btn kova-btn-light">
              Submit Manuscript
            </Link>
          </div>
        </div>
      </section>
    </div>
    <Footer/>
   </>
  );
};

export default Services;