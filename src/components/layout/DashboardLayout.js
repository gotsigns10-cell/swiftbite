import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function DashboardLayout({ children, navItems, roleLabel, roleColor }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <h2>Swift<span>Bite</span></h2>
          <p>{roleLabel} Dashboard</p>
        </div>
        <ul className="sidebar-nav">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.exact}
                className={({ isActive }) => isActive ? "active" : ""}
              >
                <span style={{ fontSize: 18 }}>{item.icon}</span>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="sidebar-footer">
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
            <div className="avatar" style={{ background: roleColor, width: 36, height: 36, fontSize: 12 }}>
              {user?.avatar}
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600 }}>{user?.name}</div>
              <div style={{ fontSize: 12, opacity: 0.5 }}>{user?.email}</div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            style={{
              width: "100%", padding: "8px 12px", borderRadius: "var(--radius-sm)",
              background: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.7)",
              fontSize: 13, textAlign: "center", transition: "all 0.2s"
            }}
            onMouseOver={(e) => { e.target.style.background = "rgba(239,68,68,0.3)"; e.target.style.color = "white"; }}
            onMouseOut={(e) => { e.target.style.background = "rgba(255,255,255,0.1)"; e.target.style.color = "rgba(255,255,255,0.7)"; }}
          >
            Sign Out
          </button>
        </div>
      </aside>
      <main className="main-content">
        {children}
      </main>
    </div>
  );
}
