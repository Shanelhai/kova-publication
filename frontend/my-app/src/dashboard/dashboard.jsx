import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import Login from "./login";
import Register from "./register";
import api from "../api/api";
import Account from "../assets/account.jpg";
import "./dashboard.css";
import Footer from "../allcomponents/footer/footer";

const Dashboard = () => {
  const [activeForm, setActiveForm] = useState("login");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "" });

  const navigate = useNavigate();

  // Fetch user profile
  const fetchUser = useCallback(async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    try {
      const res = await api.get("/auth/me");
      const data = res.data.user;

      setUser(data);
      setFormData({
        name: data?.name || "",
        email: data?.email || "",
      });
    } catch (err) {
      console.error(err);

      if (err.response?.status === 401) {
        localStorage.clear();
        localStorage.setItem("role", "user");
        window.dispatchEvent(new Event("storageChange"));
        setUser(null);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  // Logout
  const handleLogout = () => {
    localStorage.clear();
    localStorage.setItem("role", "user");
    window.dispatchEvent(new Event("storageChange"));
    setUser(null);
    navigate("/");
  };

  // Input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Update Name & Email
  const handleUpdate = async () => {
    try {
      const payload = {
        name: formData.name,
        email: formData.email,
      };

      const res = await api.put("/profile/update-profile", payload);

      if (res.data?.success) {
        alert("Profile updated successfully ✅");
        setIsEditing(false);
        fetchUser();
      }
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  // Delete account
  const handleDeleteAccount = async () => {
    if (
      !window.confirm(
        "Are you sure you want to permanently delete your account? This cannot be undone."
      )
    ) {
      return;
    }

    try {
      await api.delete("/auth/delete-profile");
      localStorage.clear();
      localStorage.setItem("role", "user");
      window.dispatchEvent(new Event("storageChange"));
      setUser(null);
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  if (loading) {
    return <div className="loading-container-dark">Loading your profile...</div>;
  }

  // ================= LOGGED-IN DASHBOARD (NAME, EMAIL & ROLE ONLY) =================
  if (user) {
    return (
      <>
      <div className="new-dashboard-page">
        <div className="new-dashboard-container">
          {/* TOP BANNER */}
          <div className="profile-banner white-border-infinite">
            <div className="banner-content">
              <div className="brand-badge">KΛVΛ Account</div>
              <h1>Welcome, {user.name}</h1>
              <p>Dashboard: {isEditing ? "Editing mode" : "Manage your account"}</p>
            </div>

            <div className="stats-banner-strip">
              <div className="stat-card">
                <span>{(user.role || "user").toUpperCase()}</span>
                <p>Account Role</p>
              </div>
            </div>
          </div>

          <div className="new-profile-layout">
            {/* LEFT SIDE */}
            <div className="new-profile-left white-border-infinite">
              <div className="premium-gallery-container">
                <img src={Account} alt="User" className="dash-main-image" />
              </div>

              <h3 className="new-user-name">{user.name}</h3>

              <div className="new-bio-section">
                <strong>Role:</strong>
                <p style={{ textTransform: "capitalize" }}>{user.role || "user"}</p>
              </div>

              <div className="left-side-actions">
                {!isEditing ? (
                  <button
                    type="button"
                    onClick={() => setIsEditing(true)}
                    className="new-btn-update"
                  >
                    Edit
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setIsEditing(false);
                      setFormData({ name: user.name || "", email: user.email || "" });
                    }}
                    className="new-btn-cancel"
                  >
                    Cancel
                  </button>
                )}

                <button type="button" onClick={handleLogout} className="new-btn-logout">
                  Logout
                </button>
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="new-profile-right white-border-infinite">
              {!isEditing ? (
                <div className="details-grid-wrapper animate-slide-in">
                  <h3>Account Details</h3>

                  <div className="details-grid-new">
                    <div className="detail-item-new">
                      <strong>Full Name:</strong> {user.name}
                    </div>
                    <div className="detail-item-new">
                      <strong>Email Address:</strong> {user.email}
                    </div>
                    <div className="detail-item-new">
                      <strong>Role:</strong>{" "}
                      <span style={{ textTransform: "capitalize" }}>
                        {user.role || "user"}
                      </span>
                    </div>
                  </div>

                  <div className="bottom-danger-zone">
                    <button
                      type="button"
                      onClick={handleDeleteAccount}
                      className="new-btn-delete"
                    >
                      Permanently Delete Account
                    </button>
                  </div>
                </div>
              ) : (
                <div className="edit-mode-container-new animate-slide-in">
                  <h3>Update Account Details</h3>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleUpdate();
                    }}
                  >
                    <div className="edit-grid-new">
                      <div className="edit-field">
                        <strong>Full Name:</strong>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="edit-field">
                        <strong>Email Address:</strong>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="edit-field">
                        <strong>Role (Read Only):</strong>
                        <input
                          type="text"
                          value={(user.role || "user").toUpperCase()}
                          disabled
                        />
                      </div>
                    </div>

                    <div className="save-changes-box">
                      <button type="submit" className="new-btn-save">
                        Save All Changes
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer/>
      </>
    );
  }

  // ================= LOGIN / REGISTER VIEW =================
  return (
    <>
    <div className="look-at-love-wrapper">
      <div className="access-side">
        <div className="access-glass-box white-border-infinite">
          <div className="auth-header-tabs">
            <button
              type="button"
              className={activeForm === "register" ? "active-tab" : "tab"}
              onClick={() => setActiveForm("register")}
            >
              Register
            </button>
            <button
              type="button"
              className={activeForm === "login" ? "active-tab" : "tab"}
              onClick={() => setActiveForm("login")}
            >
              Login
            </button>
          </div>

          <div className="auth-form-body">
            {activeForm === "login" ? (
              <Login onLogin={fetchUser} />
            ) : (
              <Register onRegister={() => setActiveForm("login")} />
            )}
          </div>
        </div>
      </div>
    </div>
    <Footer/>
    </>
  );
};

export default Dashboard;