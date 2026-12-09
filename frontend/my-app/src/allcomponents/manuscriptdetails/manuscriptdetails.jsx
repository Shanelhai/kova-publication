import React, { useEffect, useState } from "react";
import "./manuscriptdetails.css";

const API_ADMIN = "https://kova-publication.onrender.com/api/admin";

const getAuthToken = () => {
  return (
    localStorage.getItem("token") ||
    localStorage.getItem("authToken") ||
    localStorage.getItem("adminToken") ||
    ""
  );
};

const ManuscriptsDetails = () => {
  const [manuscripts, setManuscripts] = useState([]);
  const [stats, setStats] = useState(null);
  const [statusFilter, setStatusFilter] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");

  // Edit Modal State
  const [selectedMs, setSelectedMs] = useState(null);
  const [editStatus, setEditStatus] = useState("Submitted");
  const [editRemarks, setEditRemarks] = useState("");
  const [updating, setUpdating] = useState(false);

  // आपके Backend model enum से 100% मैच करने वाले स्टेटस
  const statusOptions = [
    "Submitted",
    "Plagiarism Check",
    "Under Review",
    "Accepted",
    "Published",
    "Rejected",
  ];

  const fetchStats = async () => {
    try {
      const token = getAuthToken();
      const res = await fetch(`${API_ADMIN}/dashboard-stats`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      const data = await res.json();
      if (data.success && data.stats) {
        setStats(data.stats);
      }
    } catch (err) {
      console.error("Stats fetch error:", err);
    }
  };

  const fetchManuscripts = async (
    customSearch = search,
    customStatus = statusFilter
  ) => {
    try {
      setLoading(true);
      setError("");

      const token = getAuthToken();
      const params = new URLSearchParams();
      if (customStatus) params.append("status", customStatus);
      if (customSearch.trim()) params.append("search", customSearch.trim());

      const queryString = params.toString() ? `?${params.toString()}` : "";
      const res = await fetch(`${API_ADMIN}/manuscripts${queryString}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.message || `Failed to load manuscripts (${res.status})`
        );
      }

      const list = Array.isArray(data.data) ? data.data : [];
      setManuscripts(list);
    } catch (err) {
      setError(err.message || "Unable to fetch manuscripts.");
      setManuscripts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
    fetchManuscripts("", "");
  }, []);

  const handleFilterClick = (st) => {
    setStatusFilter(st);
    fetchManuscripts(search, st);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchManuscripts(search, statusFilter);
  };

  const openEditModal = (item) => {
    setSelectedMs(item);
    setEditStatus(item.status || "Submitted");
    setEditRemarks(item.adminRemarks || "");
    setFeedback("");
    setError("");
  };

  const handleUpdateStatus = async (e) => {
    e.preventDefault();
    if (!selectedMs) return;

    try {
      setUpdating(true);
      const token = getAuthToken();
      const res = await fetch(`${API_ADMIN}/manuscripts/${selectedMs._id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          status: editStatus,
          adminRemarks: editRemarks,
        }),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Update failed.");
      }

      setFeedback(`Updated ${selectedMs.trackingId} to "${editStatus}".`);
      setSelectedMs(null);
      fetchManuscripts(search, statusFilter);
      fetchStats();
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdating(false);
    }
  };

  const handleDeleteManuscript = async (item) => {
    if (
      !window.confirm(
        `Delete ${item.trackingId} and all its files from Cloudinary permanently?`
      )
    )
      return;

    try {
      const token = getAuthToken();
      const res = await fetch(`${API_ADMIN}/manuscripts/${item._id}`, {
        method: "DELETE",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Delete failed.");
      }
      setFeedback(`Deleted ${item.trackingId} successfully.`);
      fetchManuscripts(search, statusFilter);
      fetchStats();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <div className="adm-page">
        <div className="adm-container">
          <div className="adm-header">
            <div>
              <span className="adm-badge">Admin Editorial Desk</span>
              <h1>Manuscripts Details</h1>
              <p>
                Review incoming research articles and theses, download files
                from Cloudinary, and update live tracking statuses.
              </p>
            </div>
            <button
              type="button"
              className="adm-btn adm-btn-outline"
              onClick={() => {
                fetchStats();
                fetchManuscripts(search, statusFilter);
              }}
            >
              Refresh List
            </button>
          </div>

          {/* Overview Stats */}
          {stats && (
            <div className="adm-stats-grid">
              <div className="adm-stat-card">
                <span>Total Manuscripts</span>
                <strong>{stats.totalManuscripts ?? 0}</strong>
              </div>
              <div className="adm-stat-card">
                <span>Pending / In Review</span>
                <strong>{stats.pendingReview ?? 0}</strong>
              </div>
              <div className="adm-stat-card">
                <span>Accepted / Published</span>
                <strong>{stats.publishedOrAccepted ?? 0}</strong>
              </div>
              <div className="adm-stat-card">
                <span>Contact Messages</span>
                <strong>{stats.contactMessages ?? 0}</strong>
              </div>
            </div>
          )}

          {/* Filter & Search Toolbar */}
          <div className="adm-toolbar">
            <div className="adm-filter-pills">
              <button
                type="button"
                className={`adm-pill ${statusFilter === "" ? "active" : ""}`}
                onClick={() => handleFilterClick("")}
              >
                All
              </button>
              {statusOptions.map((st) => (
                <button
                  key={st}
                  type="button"
                  className={`adm-pill ${statusFilter === st ? "active" : ""}`}
                  onClick={() => handleFilterClick(st)}
                >
                  {st}
                </button>
              ))}
            </div>

            <form onSubmit={handleSearchSubmit} className="adm-search-box">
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

          {feedback && <div className="adm-alert success">{feedback}</div>}
          {error && <div className="adm-alert error">{error}</div>}

          {/* Table */}
          <div className="adm-panel">
            {loading ? (
              <div className="adm-state-box">Loading manuscripts...</div>
            ) : manuscripts.length === 0 ? (
              <div className="adm-state-box">No manuscripts found.</div>
            ) : (
              <div className="adm-table-wrap">
                <table className="adm-table">
                  <thead>
                    <tr>
                      <th>Tracking ID</th>
                      <th>Author &amp; Contact</th>
                      <th>Paper / Thesis Title</th>
                      <th>Service &amp; Subject</th>
                      <th>Status</th>
                      <th>Cloud Files &amp; Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {manuscripts.map((item) => (
                      <tr key={item._id || item.trackingId}>
                        <td>
                          <strong>{item.trackingId || "—"}</strong>
                          <div className="adm-subtext">
                            {item.createdAt
                              ? new Date(item.createdAt).toLocaleDateString("en-IN")
                              : "—"}
                          </div>
                        </td>
                        <td>
                          <strong>{item.authorName || "—"}</strong>
                          <div className="adm-subtext">{item.email || "—"}</div>
                          <div className="adm-subtext">{item.phone || "—"}</div>
                        </td>
                        <td className="adm-col-title">
                          <strong>{item.paperTitle || "—"}</strong>
                          {item.adminRemarks && (
                            <div className="adm-remark-text">
                              <em>Remark: {item.adminRemarks}</em>
                            </div>
                          )}
                        </td>
                        <td>
                          <div>{item.serviceType || "—"}</div>
                          <div className="adm-subtext">
                            {item.subjectArea || "—"}
                          </div>
                        </td>
                        <td>
                          <span
                            className={`adm-status ${(item.status || "")
                              .toLowerCase()
                              .replace(/\s+/g, "-")}`}
                          >
                            {item.status || "Submitted"}
                          </span>
                        </td>
                        <td>
                          <div className="adm-cell-actions">
                            {/* Multiple Cloudinary Files */}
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

                            {/* Fallback अगर पुराना single fileUrl हो */}
                            {!item.files?.length && item.fileUrl && (
                              <a
                                href={item.fileUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="adm-btn adm-btn-outline adm-btn-sm"
                              >
                                Download File
                              </a>
                            )}

                            <button
                              type="button"
                              className="adm-btn adm-btn-primary adm-btn-sm"
                              onClick={() => openEditModal(item)}
                            >
                              Update Status
                            </button>

                            <button
                              type="button"
                              className="adm-btn adm-btn-outline adm-btn-sm"
                              style={{ color: "#8a2c20", borderColor: "#8a2c20" }}
                              onClick={() => handleDeleteManuscript(item)}
                            >
                              Delete
                            </button>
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

        {/* Update Status Modal */}
        {selectedMs && (
          <div
            className="adm-modal-backdrop"
            onClick={() => setSelectedMs(null)}
          >
            <div className="adm-modal" onClick={(e) => e.stopPropagation()}>
              <h2>Update Manuscript Status</h2>
              <p className="adm-modal-sub">
                <strong>{selectedMs.trackingId}</strong> — {selectedMs.paperTitle}
              </p>

              <form onSubmit={handleUpdateStatus}>
                <div className="adm-form-group">
                  <label htmlFor="editStatus">Current Stage / Status</label>
                  <select
                    id="editStatus"
                    className="adm-select"
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value)}
                  >
                    {statusOptions.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="adm-form-group">
                  <label htmlFor="editRemarks">
                    Editorial Remarks (Visible on Live Tracking)
                  </label>
                  <textarea
                    id="editRemarks"
                    rows="4"
                    className="adm-textarea"
                    placeholder="Write progress update, similarity score note, or revision feedback..."
                    value={editRemarks}
                    onChange={(e) => setEditRemarks(e.target.value)}
                  />
                </div>

                <div className="adm-modal-actions">
                  <button
                    type="button"
                    className="adm-btn adm-btn-outline"
                    onClick={() => setSelectedMs(null)}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="adm-btn adm-btn-primary"
                    disabled={updating}
                  >
                    {updating ? "Saving..." : "Save Update"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default ManuscriptsDetails;
