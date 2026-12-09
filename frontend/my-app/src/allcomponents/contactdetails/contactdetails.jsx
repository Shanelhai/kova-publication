import React, { useEffect, useState } from "react";
import "./contactdetails.css";

const API_CONTACT = "https://kova-publication.onrender.com/api/contact";

const getAuthToken = () => {
  return (
    localStorage.getItem("token") ||
    localStorage.getItem("authToken") ||
    localStorage.getItem("adminToken") ||
    ""
  );
};

const ContactDetails = () => {
  const [messages, setMessages] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");

  const fetchContacts = async () => {
    try {
      setLoading(true);
      setError("");

      const token = getAuthToken();
      const res = await fetch(`${API_CONTACT}/contacts`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.error || data.message || `Failed to fetch contact messages (${res.status})`
        );
      }

      const list = Array.isArray(data.data)
        ? data.data
        : Array.isArray(data)
        ? data
        : [];
      setMessages(list);
    } catch (err) {
      setError(err.message || "Failed to fetch contact messages.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this message?")) return;

    try {
      setFeedback("");
      setError("");
      const token = getAuthToken();

      const res = await fetch(`${API_CONTACT}/contacts/${id}`, {
        method: "DELETE",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || data.message || "Failed to delete message.");
      }

      setFeedback("Message deleted successfully.");
      setMessages((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.message || "Unable to delete message.");
    }
  };

  const filteredMessages = messages.filter((msg) => {
    const q = search.toLowerCase();
    return (
      (msg.name || "").toLowerCase().includes(q) ||
      (msg.email || "").toLowerCase().includes(q) ||
      (msg.message || "").toLowerCase().includes(q)
    );
  });

  return (
    <>
      <div className="adm-page">
        <div className="adm-container">
          {/* Header */}
          <div className="adm-header">
            <div>
              <span className="adm-badge">Admin Inbox</span>
              <h1>Contact &amp; Feedback Messages</h1>
              <p>View and manage enquiries and author feedback submitted on Kova Publication.</p>
            </div>
            <div className="adm-stat-card">
              <span>Total Messages</span>
              <strong>{filteredMessages.length}</strong>
            </div>
          </div>

          {/* Search & Refresh Toolbar */}
          <div className="adm-toolbar">
            <div className="adm-search-box">
              <input
                type="text"
                className="adm-input"
                placeholder="Search by name, email, or message..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button
              type="button"
              className="adm-btn adm-btn-outline"
              onClick={fetchContacts}
            >
              Refresh
            </button>
          </div>

          {feedback && <div className="adm-alert success">{feedback}</div>}
          {error && <div className="adm-alert error">{error}</div>}

          {/* Messages Card Grid */}
          <div className="adm-panel">
            {loading ? (
              <div className="adm-state-box">Loading messages...</div>
            ) : filteredMessages.length === 0 ? (
              <div className="adm-state-box">No contact messages found.</div>
            ) : (
              <div className="adm-msg-grid">
                {filteredMessages.map((msg) => (
                  <div key={msg._id} className="adm-msg-card">
                    <div>
                      <div className="adm-msg-top">
                        <div>
                          <h3>{msg.name || "—"}</h3>
                          <a href={`mailto:${msg.email}`}>{msg.email || "—"}</a>
                        </div>
                      </div>
                      <p className="adm-msg-body" style={{ marginTop: "12px" }}>
                        {msg.message || "—"}
                      </p>
                    </div>

                    <div className="adm-msg-footer">
                      <span>
                        {msg.createdAt
                          ? new Date(msg.createdAt).toLocaleDateString("en-IN", {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            })
                          : "—"}
                      </span>
                      <button
                        type="button"
                        className="adm-btn adm-btn-danger adm-btn-sm"
                        onClick={() => handleDelete(msg._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactDetails;
