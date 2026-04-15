import { useEffect, useState } from "react";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [activeSection, setActiveSection] = useState("USERS");

  useEffect(() => {
    fetchAllUsers();
  }, []);

  const fetchAllUsers = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:8080/api/admin/users", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error("Failed to fetch users");
    }
  };

  return (
    <div className="admin-layout">
      {/* ===== SIDEBAR ===== */}
      <div className="admin-sidebar">
        <div className="admin-title">Admin Panel</div>

        <div
          className={`sidebar-item ${
            activeSection === "USERS" ? "active" : ""
          }`}
          onClick={() => setActiveSection("USERS")}
        >
          👥 Users
        </div>

        <div className="sidebar-item">
          🚨 Requests (Coming Soon)
        </div>

        <div className="sidebar-item">
          ⚙️ System (Coming Soon)
        </div>
      </div>

      {/* ===== MAIN CONTENT ===== */}
      <div className="admin-main">
        <div className="section-title">
          {activeSection === "USERS" && "All Users"}
        </div>

        <div className="user-scroll">
          {users.length === 0 ? (
            <div className="alert alert-info">
              No users available.
            </div>
          ) : (
            users.map((user) => (
              <div key={user.id} className="user-card">
                <div className="d-flex justify-content-between align-items-start">
                  <div>
                    <h6 className="mb-1">
                      {user.name} 
                      <span className="badge bg-secondary ms-2">
                        {user.role}
                      </span>
                    </h6>
                    <p className="mb-1 text-muted">
                      📧 {user.email}
                    </p>
                    <small className="text-muted">
                      📍 {user.location || "N/A"}
                    </small>
                  </div>

                  <div className="user-actions">
                    <button className="btn btn-outline-primary btn-sm me-2">
                      View
                    </button>
                    <button className="btn btn-outline-danger btn-sm">
                      Block
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
