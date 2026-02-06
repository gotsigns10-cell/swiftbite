import React from "react";
import { useAuth } from "../../context/AuthContext";
import DashboardLayout from "../../components/layout/DashboardLayout";

const navItems = [
  { path: "/admin", label: "Dashboard", icon: "📊", exact: true },
  { path: "/admin/users", label: "Users", icon: "👥" },
  { path: "/admin/vendors", label: "Vendors", icon: "🏪" },
  { path: "/admin/orders", label: "All Orders", icon: "📦" },
  { path: "/admin/analytics", label: "Analytics", icon: "📈" },
  { path: "/admin/disputes", label: "Disputes", icon: "⚠️" },
  { path: "/admin/settings", label: "Settings", icon: "⚙️" },
];

export default function AdminSettings() {
  const { user } = useAuth();

  return (
    <DashboardLayout navItems={navItems} roleLabel="Super Admin" roleColor="var(--secondary)">
      <div className="page-header">
        <h1>Platform Settings</h1>
        <p>Configure platform-wide settings and admin preferences</p>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3 className="card-title" style={{ marginBottom: 20 }}>Admin Profile</h3>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
            <div className="avatar" style={{ width: 56, height: 56, fontSize: 20, background: "var(--secondary)" }}>
              {user?.avatar}
            </div>
            <div>
              <h4 style={{ fontWeight: 700 }}>{user?.name}</h4>
              <p style={{ fontSize: 13, color: "var(--text-secondary)" }}>{user?.email}</p>
              <span className="badge badge-danger" style={{ marginTop: 4 }}>Super Admin</span>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Name</label>
            <input className="form-input" defaultValue={user?.name} readOnly />
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input className="form-input" defaultValue={user?.email} readOnly />
          </div>
          <button className="btn btn-primary">Update Profile</button>
        </div>

        <div>
          <div className="card" style={{ marginBottom: 16 }}>
            <h3 className="card-title" style={{ marginBottom: 16 }}>Platform Configuration</h3>
            {[
              { label: "Platform Commission", value: "15%" },
              { label: "Min Order Amount", value: "$5.00" },
              { label: "Max Delivery Radius", value: "10 miles" },
              { label: "Delivery Fee Range", value: "$1.99 - $5.99" },
              { label: "Vendor Payout Schedule", value: "Weekly (Monday)" },
              { label: "Support Hours", value: "24/7" },
            ].map((s, i) => (
              <div key={i} style={{
                display: "flex", justifyContent: "space-between",
                padding: "10px 0", borderBottom: i < 5 ? "1px solid var(--border)" : "none"
              }}>
                <span style={{ fontSize: 14, color: "var(--text-secondary)" }}>{s.label}</span>
                <span style={{ fontSize: 14, fontWeight: 600 }}>{s.value}</span>
              </div>
            ))}
          </div>

          <div className="card" style={{ marginBottom: 16 }}>
            <h3 className="card-title" style={{ marginBottom: 16 }}>Notifications</h3>
            {[
              { label: "New Vendor Applications", enabled: true },
              { label: "Dispute Alerts", enabled: true },
              { label: "Revenue Reports", enabled: true },
              { label: "System Health Alerts", enabled: true },
              { label: "Weekly Summary Email", enabled: false },
            ].map((n, i) => (
              <div key={i} style={{
                display: "flex", justifyContent: "space-between", alignItems: "center",
                padding: "10px 0", borderBottom: i < 4 ? "1px solid var(--border)" : "none"
              }}>
                <span style={{ fontSize: 14 }}>{n.label}</span>
                <div style={{
                  width: 40, height: 22, borderRadius: 11,
                  background: n.enabled ? "var(--success)" : "var(--border)",
                  position: "relative", cursor: "pointer"
                }}>
                  <div style={{
                    width: 18, height: 18, borderRadius: "50%", background: "white",
                    position: "absolute", top: 2, left: n.enabled ? 20 : 2,
                    transition: "left 0.2s", boxShadow: "var(--shadow-sm)"
                  }} />
                </div>
              </div>
            ))}
          </div>

          <div className="card">
            <h3 className="card-title" style={{ marginBottom: 16, color: "var(--danger)" }}>Danger Zone</h3>
            <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 16 }}>
              These actions are irreversible. Please proceed with caution.
            </p>
            <div style={{ display: "flex", gap: 12 }}>
              <button className="btn btn-outline btn-sm" style={{ color: "var(--warning)", borderColor: "var(--warning)" }}>
                Maintenance Mode
              </button>
              <button className="btn btn-outline btn-sm" style={{ color: "var(--danger)", borderColor: "var(--danger)" }}>
                Clear Cache
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
