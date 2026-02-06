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

export default function AdminDashboard() {
  const { user } = useAuth();
  const profile = user?.profile || {};

  return (
    <DashboardLayout navItems={navItems} roleLabel="Super Admin" roleColor="var(--secondary)">
      <div className="topbar">
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800 }}>Platform Overview</h1>
          <p style={{ color: "var(--text-secondary)", fontSize: 14 }}>
            Welcome back, {user?.name}. Here's your platform summary.
          </p>
        </div>
        <div className="topbar-right">
          <span className="badge badge-danger">{profile.activeDisputes} disputes</span>
          <span className="badge badge-warning">{profile.pendingApprovals} pending</span>
          <div className="avatar" style={{ background: "var(--secondary)" }}>{user?.avatar}</div>
        </div>
      </div>

      <div className="grid-4 fade-in">
        <div className="stat-card">
          <div className="stat-label">Total Users</div>
          <div className="stat-value" style={{ color: "var(--primary)" }}>
            {profile.totalUsers?.toLocaleString()}
          </div>
          <div className="stat-change positive">+234 this month</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Active Vendors</div>
          <div className="stat-value" style={{ color: "var(--accent)" }}>
            {profile.totalVendors}
          </div>
          <div className="stat-change positive">+12 new applications</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Total Orders</div>
          <div className="stat-value">
            {profile.totalOrders?.toLocaleString()}
          </div>
          <div className="stat-change positive">+1,240 this week</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Platform Revenue</div>
          <div className="stat-value" style={{ color: "var(--success)" }}>
            ${(profile.platformRevenue / 1000).toFixed(0)}K
          </div>
          <div className="stat-change positive">+15.3% growth</div>
        </div>
      </div>

      {/* System Health */}
      <div className="card slide-up" style={{ marginTop: 24 }}>
        <div className="card-header">
          <h3 className="card-title">System Health</h3>
        </div>
        <div className="grid-3">
          <div style={{ textAlign: "center", padding: 16 }}>
            <div style={{ fontSize: 32, fontWeight: 800, color: "var(--success)" }}>
              {profile.systemHealth?.uptime}
            </div>
            <div style={{ fontSize: 14, color: "var(--text-secondary)" }}>Uptime</div>
          </div>
          <div style={{ textAlign: "center", padding: 16 }}>
            <div style={{ fontSize: 32, fontWeight: 800, color: "var(--info)" }}>
              {profile.systemHealth?.avgResponseTime}
            </div>
            <div style={{ fontSize: 14, color: "var(--text-secondary)" }}>Avg Response Time</div>
          </div>
          <div style={{ textAlign: "center", padding: 16 }}>
            <div style={{ fontSize: 32, fontWeight: 800, color: "var(--primary)" }}>
              {profile.systemHealth?.activeConnections?.toLocaleString()}
            </div>
            <div style={{ fontSize: 14, color: "var(--text-secondary)" }}>Active Connections</div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card slide-up" style={{ marginTop: 24 }}>
        <div className="card-header">
          <h3 className="card-title">Recent Activity</h3>
          <p className="card-subtitle">Latest platform events</p>
        </div>
        <div>
          {profile.recentActivity?.map((activity, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: 16,
              padding: "14px 0", borderBottom: i < profile.recentActivity.length - 1 ? "1px solid var(--border)" : "none"
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: "50%",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 16,
                background: activity.type === "vendor_signup" ? "#D1FAE5" :
                  activity.type === "dispute" ? "#FEE2E2" :
                  activity.type === "payout" ? "#DBEAFE" : "#FEF3C7"
              }}>
                {activity.type === "vendor_signup" ? "🏪" :
                  activity.type === "dispute" ? "⚠️" :
                  activity.type === "payout" ? "💳" : "🚩"}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 500 }}>{activity.detail}</div>
              </div>
              <div style={{ fontSize: 12, color: "var(--text-light)" }}>{activity.time}</div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
