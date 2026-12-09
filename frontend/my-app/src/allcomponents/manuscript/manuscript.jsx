import React, { useState } from "react";
import "./manuscript.css";
import Footer from "../footer/footer";

const API_BASE = "https://kova-publication.onrender.com/api/public";

const SERVICE_OPTIONS = [
  "Article Publication",
  "Article & Thesis Writing",
  "Article Editing & Proofreading",
  "Plagiarism Removal Support",
  "Conference Support",
  "Patent Support",
];

const Manuscript = () => {
  const [activeTab, setActiveTab] = useState("submit");

  // 1. Submission Form State (Multiple Files)
  const [formData, setFormData] = useState({
    authorName: "",
    email: "",
    phone: "",
    paperTitle: "",
    subjectArea: "",
    serviceType: "Article Publication",
  });
  const [files, setFiles] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submittedResult, setSubmittedResult] = useState(null);
  const [copied, setCopied] = useState(false);

  // 2. Live Tracking State
  const [trackingInput, setTrackingInput] = useState("");
  const [trackingLoading, setTrackingLoading] = useState(false);
  const [trackingError, setTrackingError] = useState("");
  const [trackedData, setTrackedData] = useState(null);

  // 3. Re-upload / Replace Files State
  const [showReupload, setShowReupload] = useState(false);
  const [reuploadEmail, setReuploadEmail] = useState("");
  const [reuploadTitle, setReuploadTitle] = useState("");
  const [reuploadFiles, setReuploadFiles] = useState([]);
  const [reuploading, setReuploading] = useState(false);
  const [reuploadMsg, setReuploadMsg] = useState({ ok: "", err: "" });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const selectedList = Array.from(e.target.files || []);
    if (selectedList.length > 10) {
      setSubmitError("You can upload a maximum of 10 files at once.");
      return;
    }
    if (selectedList.length > 0) {
      setFiles(selectedList);
      setSubmitError("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");

    if (!files || files.length === 0) {
      setSubmitError("Please upload at least one file (PDF, DOC, DOCX, or Image).");
      return;
    }

    try {
      setSubmitting(true);
      const payload = new FormData();
      payload.append("authorName", formData.authorName.trim());
      payload.append("email", formData.email.trim());
      payload.append("phone", formData.phone.trim());
      payload.append("paperTitle", formData.paperTitle.trim());
      payload.append("subjectArea", formData.subjectArea.trim());
      payload.append("serviceType", formData.serviceType);

      files.forEach((f) => {
        payload.append("files", f);
      });

      const response = await fetch(`${API_BASE}/manuscripts`, {
        method: "POST",
        body: payload,
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to submit manuscript.");
      }

      setSubmittedResult({
        trackingId: result.trackingId,
        data: result.data,
      });
      setTrackingInput(result.trackingId || "");
    } catch (err) {
      setSubmitError(err.message || "Something went wrong while submitting.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetSubmission = () => {
    setFormData({
      authorName: "",
      email: "",
      phone: "",
      paperTitle: "",
      subjectArea: "",
      serviceType: "Article Publication",
    });
    setFiles([]);
    setSubmittedResult(null);
    setSubmitError("");
    setCopied(false);
  };

  const handleCopyTrackingId = (id) => {
    if (!id) return;
    navigator.clipboard?.writeText(id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleTrackSubmit = async (e) => {
    e.preventDefault();
    const cleanedId = trackingInput.trim().toUpperCase();
    if (!cleanedId) {
      setTrackingError("Please enter a valid Tracking ID.");
      return;
    }

    try {
      setTrackingLoading(true);
      setTrackingError("");
      setTrackedData(null);
      setShowReupload(false);
      setReuploadMsg({ ok: "", err: "" });

      const response = await fetch(
        `${API_BASE}/manuscripts/track/${encodeURIComponent(cleanedId)}`
      );
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Invalid Tracking ID. Please check and try again."
        );
      }

      setTrackedData(result.data);
      setReuploadTitle(result.data?.paperTitle || "");
    } catch (err) {
      setTrackingError(err.message || "Unable to fetch manuscript status.");
    } finally {
      setTrackingLoading(false);
    }
  };

  // Re-upload (Purani files Cloudinary se delete hokar nayi update hongi)
  const handleReuploadSubmit = async (e) => {
    e.preventDefault();
    if (!trackedData?.trackingId) return;
    if (!reuploadEmail.trim()) {
      setReuploadMsg({ ok: "", err: "Please enter your registered email to verify." });
      return;
    }
    if (reuploadFiles.length === 0 && !reuploadTitle.trim()) {
      setReuploadMsg({ ok: "", err: "Select new files or update the title." });
      return;
    }

    try {
      setReuploading(true);
      setReuploadMsg({ ok: "", err: "" });

      const payload = new FormData();
      payload.append("email", reuploadEmail.trim());
      if (reuploadTitle.trim()) payload.append("paperTitle", reuploadTitle.trim());
      reuploadFiles.forEach((f) => payload.append("files", f));

      const response = await fetch(
        `${API_BASE}/manuscripts/reupload/${encodeURIComponent(trackedData.trackingId)}`,
        {
          method: "PUT",
          body: payload,
        }
      );

      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to update manuscript.");
      }

      setTrackedData(result.data);
      setReuploadFiles([]);
      setReuploadMsg({
        ok: "Old files removed and new files/details updated successfully!",
        err: "",
      });
    } catch (err) {
      setReuploadMsg({ ok: "", err: err.message });
    } finally {
      setReuploading(false);
    }
  };

  const statusSteps = [
    "Submitted",
    "Plagiarism Check",
    "Under Review",
    "Accepted",
    "Published",
  ];

  const getCurrentStepIndex = (status) => {
    const idx = statusSteps.findIndex(
      (step) => step.toLowerCase() === (status || "").toLowerCase()
    );
    return idx === -1 ? 0 : idx;
  };

  return (
    <>
      <div className="kova-ms-page">
        {/* Page Header */}
        <section className="ms-hero">
          <div className="ms-container ms-hero-content">
            <span className="ms-badge">Kova Publication Desk</span>
            <h1>Manuscript Submission &amp; Live Tracking</h1>
            <p>
              Submit your research article or thesis files for writing, refinement,
              or publication, or check the live progress of an existing
              submission using your Tracking ID.
            </p>

            {/* Mode Switcher */}
            <div className="ms-tabs" role="tablist" aria-label="Manuscript actions">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "submit"}
                className={`ms-tab-btn ${activeTab === "submit" ? "active" : ""}`}
                onClick={() => setActiveTab("submit")}
              >
                Submit Manuscript
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "track"}
                className={`ms-tab-btn ${activeTab === "track" ? "active" : ""}`}
                onClick={() => setActiveTab("track")}
              >
                Track &amp; Update Status
              </button>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="ms-main">
          <div className="ms-container ms-layout">
            {/* Left Column: Guidelines */}
            <aside className="ms-sidebar">
              <div className="ms-side-card">
                <span className="ms-subtag">Submission Guidelines</span>
                <h2>Before You Upload</h2>
                <ul className="ms-guide-list">
                  <li>
                    <strong>Multiple Files Supported:</strong> Upload up to 10
                    files at once in <code>.PDF</code>, <code>.DOC</code>,{" "}
                    <code>.DOCX</code>, or image format.
                  </li>
                  <li>
                    <strong>Instant Tracking ID:</strong> Upon submission, you
                    will receive a unique Tracking ID (e.g., <code>KP-2026-XXXXXX</code>)
                    to monitor live status.
                  </li>
                  <li>
                    <strong>Easy File Replacement:</strong> Uploaded a wrong
                    file? Use the Live Tracker tab with your Tracking ID &amp;
                    Email to replace old files anytime.
                  </li>
                  <li>
                    <strong>Confidentiality:</strong> All uploaded files and
                    research titles remain strictly confidential.
                  </li>
                </ul>
              </div>

              <div className="ms-side-card ms-quick-track-card">
                <span className="ms-subtag">Already Submitted?</span>
                <h3>Check Live Progress or Replace Files</h3>
                <p>
                  Enter your Tracking ID to view editorial remarks or replace
                  uploaded documents safely.
                </p>
                <button
                  type="button"
                  className="ms-btn ms-btn-outline"
                  onClick={() => setActiveTab("track")}
                >
                  Open Live Tracker
                </button>
              </div>
            </aside>

            {/* Right Column: Submit Form OR Live Tracker */}
            <div className="ms-content-area">
              {activeTab === "submit" ? (
                <div className="ms-card-outer">
                  <div className="ms-card-inner">
                    {submittedResult ? (
                      <div className="ms-success-panel">
                        <span className="ms-status-pill success">
                          Submission Confirmed
                        </span>
                        <h2>Manuscript Submitted Successfully</h2>
                        <p>
                          Thank you,{" "}
                          <strong>
                            {submittedResult.data?.authorName || formData.authorName}
                          </strong>
                          . Save your Tracking ID below to monitor live updates.
                        </p>

                        <div className="ms-tracking-box">
                          <div>
                            <span className="ms-tracking-label">
                              Your Tracking ID
                            </span>
                            <strong className="ms-tracking-code">
                              {submittedResult.trackingId}
                            </strong>
                          </div>
                          <button
                            type="button"
                            className="ms-btn ms-btn-outline ms-btn-sm"
                            onClick={() =>
                              handleCopyTrackingId(submittedResult.trackingId)
                            }
                          >
                            {copied ? "Copied" : "Copy ID"}
                          </button>
                        </div>

                        <div className="ms-summary-grid">
                          <div>
                            <span>Paper / Thesis Title</span>
                            <p>
                              {submittedResult.data?.paperTitle ||
                                formData.paperTitle}
                            </p>
                          </div>
                          <div>
                            <span>Files Uploaded</span>
                            <p>
                              {submittedResult.data?.files?.length || files.length}{" "}
                              file(s) stored securely
                            </p>
                          </div>
                        </div>

                        <div className="ms-success-actions">
                          <button
                            type="button"
                            className="ms-btn ms-btn-primary"
                            onClick={() => setActiveTab("track")}
                          >
                            Track This Manuscript
                          </button>
                          <button
                            type="button"
                            className="ms-btn ms-btn-outline"
                            onClick={handleResetSubmission}
                          >
                            Submit Another File
                          </button>
                        </div>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="ms-form">
                        <div className="ms-form-header">
                          <span className="ms-subtag">New Submission</span>
                          <h2>Upload Your Manuscript</h2>
                          <p>
                            Fill in the author and manuscript details below and
                            attach your documents.
                          </p>
                        </div>

                        <div className="ms-row-two">
                          <div className="ms-field">
                            <label htmlFor="authorName">Author Full Name *</label>
                            <input
                              id="authorName"
                              name="authorName"
                              type="text"
                              required
                              placeholder="Dr. / Mr. / Ms. Full Name"
                              value={formData.authorName}
                              onChange={handleInputChange}
                            />
                          </div>

                          <div className="ms-field">
                            <label htmlFor="email">Email Address *</label>
                            <input
                              id="email"
                              name="email"
                              type="email"
                              required
                              placeholder="author@university.edu"
                              value={formData.email}
                              onChange={handleInputChange}
                            />
                          </div>
                        </div>

                        <div className="ms-row-two">
                          <div className="ms-field">
                            <label htmlFor="phone">Phone / WhatsApp *</label>
                            <input
                              id="phone"
                              name="phone"
                              type="tel"
                              required
                              placeholder="+91 XXXXX XXXXX"
                              value={formData.phone}
                              onChange={handleInputChange}
                            />
                          </div>

                          <div className="ms-field">
                            <label htmlFor="serviceType">Service Type *</label>
                            <select
                              id="serviceType"
                              name="serviceType"
                              value={formData.serviceType}
                              onChange={handleInputChange}
                            >
                              {SERVICE_OPTIONS.map((srv) => (
                                <option key={srv} value={srv}>
                                  {srv}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div className="ms-field">
                          <label htmlFor="paperTitle">
                            Manuscript / Thesis Title *
                          </label>
                          <input
                            id="paperTitle"
                            name="paperTitle"
                            type="text"
                            required
                            placeholder="Enter the title of your research article or thesis"
                            value={formData.paperTitle}
                            onChange={handleInputChange}
                          />
                        </div>

                        <div className="ms-field">
                          <label htmlFor="subjectArea">
                            Subject Area / Discipline *
                          </label>
                          <input
                            id="subjectArea"
                            name="subjectArea"
                            type="text"
                            required
                            placeholder="e.g., Computer Science, Management, Life Sciences, Law"
                            value={formData.subjectArea}
                            onChange={handleInputChange}
                          />
                        </div>

                        <div className="ms-field">
                          <label htmlFor="manuscriptFile">
                            Manuscript Files (Up to 10 files: PDF / DOC / DOCX / Images) *
                          </label>
                          <label
                            htmlFor="manuscriptFile"
                            className="ms-file-dropzone"
                          >
                            <input
                              id="manuscriptFile"
                              name="files"
                              type="file"
                              multiple
                              accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
                              onChange={handleFileChange}
                              className="ms-file-hidden"
                            />
                            <span className="ms-file-title">
                              {files.length > 0
                                ? `${files.length} File(s) Selected`
                                : "Click to choose your manuscript file(s)"}
                            </span>
                            <span className="ms-file-hint">
                              {files.length > 0
                                ? files.map((f) => f.name).join(", ")
                                : "Supports PDF, DOC, DOCX, PNG, JPG (Max 10 files)"}
                            </span>
                          </label>
                        </div>

                        {submitError && (
                          <p className="ms-feedback error">{submitError}</p>
                        )}

                        <button
                          type="submit"
                          className="ms-btn ms-btn-primary ms-btn-full"
                          disabled={submitting}
                        >
                          {submitting
                            ? "Uploading to Cloud..."
                            : "Submit Manuscript"}
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              ) : (
                /* Live Tracking & Re-upload Panel */
                <div className="ms-card-outer">
                  <div className="ms-card-inner">
                    <div className="ms-form-header">
                      <span className="ms-subtag">Live Status Tracker</span>
                      <h2>Track Your Manuscript</h2>
                      <p>
                        Enter the Tracking ID provided during submission to check
                        current progress or replace uploaded files.
                      </p>
                    </div>

                    <form onSubmit={handleTrackSubmit} className="ms-track-form">
                      <div className="ms-track-input-row">
                        <input
                          type="text"
                          placeholder="Enter Tracking ID (e.g., KP-2026-XXXXXX)"
                          value={trackingInput}
                          onChange={(e) => setTrackingInput(e.target.value)}
                          aria-label="Tracking ID"
                        />
                        <button
                          type="submit"
                          className="ms-btn ms-btn-primary"
                          disabled={trackingLoading}
                        >
                          {trackingLoading ? "Checking..." : "Track Status"}
                        </button>
                      </div>
                    </form>

                    {trackingError && (
                      <p className="ms-feedback error">{trackingError}</p>
                    )}

                    {trackedData && (
                      <div className="ms-track-result">
                        <div className="ms-track-top">
                          <div>
                            <span className="ms-tracking-label">Tracking ID</span>
                            <h3 className="ms-track-id-title">
                              {trackedData.trackingId}
                            </h3>
                          </div>
                          <span className="ms-status-pill active">
                            {trackedData.status}
                          </span>
                        </div>

                        {/* Progress Stepper */}
                        <div className="ms-stepper">
                          {statusSteps.map((step, idx) => {
                            const currentIdx = getCurrentStepIndex(
                              trackedData.status
                            );
                            const isDone = idx <= currentIdx;
                            return (
                              <div
                                key={step}
                                className={`ms-step ${isDone ? "done" : ""}`}
                              >
                                <span className="ms-step-dot">{idx + 1}</span>
                                <span className="ms-step-label">{step}</span>
                              </div>
                            );
                          })}
                        </div>

                        <div className="ms-details-grid">
                          <div className="ms-detail-box">
                            <span>Author Name</span>
                            <p>{trackedData.authorName}</p>
                          </div>
                          <div className="ms-detail-box">
                            <span>Service Type</span>
                            <p>{trackedData.serviceType}</p>
                          </div>
                          <div className="ms-detail-box ms-full-span">
                            <span>Manuscript Title</span>
                            <p>{trackedData.paperTitle}</p>
                          </div>
                          <div className="ms-detail-box ms-full-span">
                            <span>Uploaded Files ({trackedData.files?.length || 0})</span>
                            {trackedData.files && trackedData.files.length > 0 ? (
                              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "6px" }}>
                                {trackedData.files.map((f, i) => (
                                  <a
                                    key={i}
                                    href={f.fileUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="ms-btn ms-btn-outline ms-btn-sm"
                                  >
                                    {f.originalName || `File ${i + 1}`}
                                  </a>
                                ))}
                              </div>
                            ) : (
                              <p>—</p>
                            )}
                          </div>
                        </div>

                        {trackedData.adminRemarks && (
                          <div className="ms-remarks-box">
                            <span>Editorial Remarks</span>
                            <p>{trackedData.adminRemarks}</p>
                          </div>
                        )}

                        {/* Toggle Re-upload / Update Form */}
                        <div style={{ marginTop: "18px" }}>
                          <button
                            type="button"
                            className="ms-btn ms-btn-outline ms-btn-sm"
                            onClick={() => setShowReupload((prev) => !prev)}
                          >
                            {showReupload
                              ? "Close Update Form"
                              : "Wrong File Uploaded? Replace Files / Update Info"}
                          </button>
                        </div>

                        {showReupload && (
                          <form
                            onSubmit={handleReuploadSubmit}
                            className="ms-form"
                            style={{
                              marginTop: "16px",
                              padding: "16px",
                              backgroundColor: "var(--ms-surface)",
                              borderRadius: "12px",
                              border: "1px dashed var(--ms-line-strong)",
                            }}
                          >
                            <div className="ms-field">
                              <label>Registered Email (For Verification) *</label>
                              <input
                                type="email"
                                required
                                placeholder="Enter the email used during submission"
                                value={reuploadEmail}
                                onChange={(e) => setReuploadEmail(e.target.value)}
                              />
                            </div>

                            <div className="ms-field">
                              <label>Update Title (Optional)</label>
                              <input
                                type="text"
                                value={reuploadTitle}
                                onChange={(e) => setReuploadTitle(e.target.value)}
                              />
                            </div>

                            <div className="ms-field">
                              <label>Select New File(s) (Replaces old files)</label>
                              <input
                                type="file"
                                multiple
                                accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
                                onChange={(e) =>
                                  setReuploadFiles(Array.from(e.target.files || []))
                                }
                              />
                            </div>

                            {reuploadMsg.err && (
                              <p className="ms-feedback error">{reuploadMsg.err}</p>
                            )}
                            {reuploadMsg.ok && (
                              <p className="ms-feedback" style={{ color: "var(--ms-success)" }}>
                                {reuploadMsg.ok}
                              </p>
                            )}

                            <button
                              type="submit"
                              className="ms-btn ms-btn-primary ms-btn-sm"
                              disabled={reuploading}
                            >
                              {reuploading ? "Replacing Files..." : "Replace & Update"}
                            </button>
                          </form>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
        <Footer />
      </div>
    </>
  );
};

export default Manuscript;
