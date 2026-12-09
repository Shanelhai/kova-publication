import React, { useEffect, useState } from "react";
import "./published.css";


const API_ADMIN = "https://kova-publication.onrender.com/api/admin";

const Published = () => {
  const [records, setRecords] = useState([]);
  const [stageFilter, setStageFilter] = useState("Accepted,Published");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  const fetchPublished = async () => {
    try {
      setLoading(true);
      setError("");
      const params = new URLSearchParams();
      params.append("status", stageFilter);
      if (search.trim()) params.append("search", search.trim());

      const res = await fetch(`${API_ADMIN}/manuscripts?${params.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to load published records.");
      }
      setRecords(data.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPublished();
  }, [stageFilter]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchPublished();
  };

  return (
    <>
      <div className="adm-page">
        <div className="adm-container">
          <div className="adm-header">
            <div>
              <span className="adm-badge">Completed &amp; Approved Archive</span>
              <h1>Published &amp; Accepted Manuscripts</h1>
              <p>
                Archive of research articles and theses marked as Accepted or
                Published by Kova Publication.
              </p>
            </div>
            <div className="adm-stat-card" style={{ margin: 0 }}>
              <span>Showing Records</span>
              <strong>{records.length}</strong>
            </div>
          </div>

          {/* Filter & Search */}
          <div className="adm-toolbar">
            <div className="adm-filter-pills">
              <button
                type="button"
                className={`adm-pill ${
                  stageFilter === "Accepted,Published" ? "active" : ""
                }`}
                onClick={() => setStageFilter("Accepted,Published")}
              >
                All Approved ({records.length})
              </button>
              <button
                type="button"
                className={`adm-pill ${
                  stageFilter === "Published" ? "active" : ""
                }`}
                onClick={() => setStageFilter("Published")}
              >
                Published Only
              </button>
              <button
                type="button"
                className={`adm-pill ${
                  stageFilter === "Accepted" ? "active" : ""
                }`}
                onClick={() => setStageFilter("Accepted")}
              >
                Accepted Only
              </button>
            </div>

            <form onSubmit={handleSearch} className="adm-search-box">
              <input
                type="text"
                className="adm-input"
                placeholder="Search Tracking ID, Author, Title..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <button type="submit" className="adm-btn adm-btn-primary">
                Search
              </button>
            </form>
          </div>

          {error && <div className="adm-alert error">{error}</div>}

          <div className="adm-panel">
            {loading ? (
              <div className="adm-state-box">Loading archive...</div>
            ) : records.length === 0 ? (
              <div className="adm-state-box">
                No accepted or published manuscripts found.
              </div>
            ) : (
              <div className="adm-table-wrap">
                <table className="adm-table">
                  <thead>
                    <tr>
                      <th>Tracking ID</th>
                      <th>Author</th>
                      <th>Manuscript Title</th>
                      <th>Service &amp; Discipline</th>
                      <th>Status</th>
                      <th>Completed Date</th>
                      <th>Documents</th>
                    </tr>
                  </thead>
                  <tbody>
                    {records.map((item) => (
                      <tr key={item._id}>
                        <td>
                          <strong>{item.trackingId}</strong>
                        </td>
                        <td>
                          <strong>{item.authorName}</strong>
                          <div style={{ fontSize: "0.86rem", color: "#5c5752" }}>
                            {item.email}
                          </div>
                        </td>
                        <td style={{ maxWidth: "300px" }}>
                          <strong>{item.paperTitle}</strong>
                          {item.adminRemarks && (
                            <div
                              style={{
                                fontSize: "0.86rem",
                                color: "#5c5752",
                                marginTop: "4px",
                              }}
                            >
                              <em>{item.adminRemarks}</em>
                            </div>
                          )}
                        </td>
                        <td>
                          <div>{item.serviceType}</div>
                          <div style={{ fontSize: "0.86rem", color: "#5c5752" }}>
                            {item.subjectArea}
                          </div>
                        </td>
                        <td>
                          <span
                            className={`adm-status ${(
                              item.status || ""
                            ).toLowerCase()}`}
                          >
                            {item.status}
                          </span>
                        </td>
                        <td>
                          {new Date(item.updatedAt).toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })}
                        </td>
                        <td>
                          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                            {Array.isArray(item.files) &&
                              item.files.map((f, idx) => (
                                <a
                                  key={idx}
                                  href={f.fileUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="adm-btn adm-btn-outline adm-btn-sm"
                                >
                                  {f.originalName
                                    ? f.originalName.slice(0, 18)
                                    : `File ${idx + 1}`}
                                </a>
                              ))}
                            {!item.files?.length && item.fileUrl && (
                              <a
                                href={item.fileUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="adm-btn adm-btn-outline adm-btn-sm"
                              >
                                View File
                              </a>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Published;
