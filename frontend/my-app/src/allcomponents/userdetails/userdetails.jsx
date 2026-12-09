import React, { useEffect, useState } from "react";
import "./userdetails.css";



const API_AUTH = "https://kova-publication.onrender.com/api/auth";

const UserDetails = () => {
  const [activeTab, setActiveTab] = useState("users");
  const [users, setUsers] = useState([]);
  const [loginHistory, setLoginHistory] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Single User Modal State
  const [selectedUser, setSelectedUser] = useState(null);

  const token = localStorage.getItem("token");

  const fetchUsersAndHistory = async () => {
    try {
      setLoading(true);
      setError("");

      const [usersRes, historyRes] = await Promise.all([
        fetch(`${API_AUTH}/users`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch(`${API_AUTH}/login-history`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      const usersData = await usersRes.json();
      const historyData = await historyRes.json();

      if (!usersRes.ok) {
        throw new Error(usersData.message || "Failed to fetch users.");
      }

      setUsers(usersData.users || []);
      setLoginHistory(Array.isArray(historyData) ? historyData : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsersAndHistory();
  }, []);

  const handleViewUser = async (id) => {
    try {
      const res = await fetch(`${API_AUTH}/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) setSelectedUser(data);
    } catch (err) {
      console.error(err);
    }
  };

  const filteredUsers = users.filter((u) => {
    const q = search.toLowerCase();
    return (
      (u.name || "").toLowerCase().includes(q) ||
      (u.email || "").toLowerCase().includes(q) ||
      (u.city || "").toLowerCase().includes(q) ||
      (u.phone || "").toLowerCase().includes(q)
    );
  });

  return (
   <>
    <div className="adm-page">
      <div className="adm-container">
        <div className="adm-header">
          <div>
            <span className="adm-badge">Account Directory</span>
            <h1>User Details &amp; Login Activity</h1>
            <p>
              View registered researchers, contact information, and recent user
              login logs.
            </p>
          </div>
          <div className="adm-stat-card" style={{ margin: 0 }}>
            <span>Registered Users</span>
            <strong>{users.length}</strong>
          </div>
        </div>

        {/* Tabs & Search */}
        <div className="adm-toolbar">
          <div className="adm-filter-pills">
            <button
              type="button"
              className={`adm-pill ${activeTab === "users" ? "active" : ""}`}
              onClick={() => setActiveTab("users")}
            >
              Registered Users ({users.length})
            </button>
            <button
              type="button"
              className={`adm-pill ${activeTab === "history" ? "active" : ""}`}
              onClick={() => setActiveTab("history")}
            >
              Login History ({loginHistory.length})
            </button>
          </div>

          {activeTab === "users" && (
            <div className="adm-search-box">
              <input
                type="text"
                className="adm-input"
                placeholder="Search name, email, city, phone..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          )}
        </div>

        {error && <div className="adm-alert error">{error}</div>}

        <div className="adm-panel">
          {loading ? (
            <div className="adm-state-box">Loading user records...</div>
          ) : activeTab === "users" ? (
            filteredUsers.length === 0 ? (
              <div className="adm-state-box">No users found.</div>
            ) : (
              <div className="adm-table-wrap">
                <table className="adm-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>City</th>
                      <th>Role</th>
                      <th>Last Login</th>
                      <th>Profile</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUsers.map((user) => (
                      <tr key={user._id}>
                        <td>
                          <strong>{user.name}</strong>
                        </td>
                        <td>{user.email}</td>
                        <td>{user.phone || "—"}</td>
                        <td>{user.city || "—"}</td>
                        <td>
                          <span className="adm-status">{user.role}</span>
                        </td>
                        <td>
                          {user.lastLogin
                            ? new Date(user.lastLogin).toLocaleString("en-IN", {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              })
                            : "Never"}
                        </td>
                        <td>
                          <button
                            type="button"
                            className="adm-btn adm-btn-outline adm-btn-sm"
                            onClick={() => handleViewUser(user._id)}
                          >
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          ) : loginHistory.length === 0 ? (
            <div className="adm-state-box">No login history recorded.</div>
          ) : (
            <div className="adm-table-wrap">
              <table className="adm-table">
                <thead>
                  <tr>
                    <th>User Name</th>
                    <th>Email</th>
                    <th>IP Address</th>
                    <th>Device / Browser</th>
                    <th>Login Time</th>
                  </tr>
                </thead>
                <tbody>
                  {loginHistory.map((log) => (
                    <tr key={log._id}>
                      <td>
                        <strong>{log.user?.name || "User"}</strong>
                      </td>
                      <td>{log.user?.email || "—"}</td>
                      <td>{log.ip || "—"}</td>
                      <td style={{ maxWidth: "280px", fontSize: "0.88rem" }}>
                        {log.device || "—"}
                      </td>
                      <td>
                        {new Date(log.createdAt).toLocaleString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* User Profile Detail Modal */}
      {selectedUser && (
        <div
          className="adm-modal-backdrop"
          onClick={() => setSelectedUser(null)}
        >
          <div className="adm-modal" onClick={(e) => e.stopPropagation()}>
            <h2>{selectedUser.name}</h2>
            <p className="adm-modal-sub">{selectedUser.email}</p>

            <div className="adm-form-group">
              <label>Phone Number</label>
              <div>{selectedUser.phone || "Not provided"}</div>
            </div>
            <div className="adm-form-group">
              <label>City</label>
              <div>{selectedUser.city || "Not provided"}</div>
            </div>
            <div className="adm-form-group">
              <label>Address</label>
              <div>{selectedUser.address || "Not provided"}</div>
            </div>
            <div className="adm-form-group">
              <label>Account Role</label>
              <div>{selectedUser.role}</div>
            </div>
            <div className="adm-form-group">
              <label>Joined On</label>
              <div>
                {selectedUser.createdAt
                  ? new Date(selectedUser.createdAt).toLocaleDateString("en-IN")
                  : "—"}
              </div>
            </div>

            <div className="adm-modal-actions">
              <button
                type="button"
                className="adm-btn adm-btn-primary"
                onClick={() => setSelectedUser(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
   </>
  );
};

export default UserDetails;