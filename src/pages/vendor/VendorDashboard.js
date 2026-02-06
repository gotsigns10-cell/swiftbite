import React from "react";
import { useAuth } from "../../context/AuthContext";
import DashboardLayout from "../../components/layout/DashboardLayout";

const navItems = [
  { path: "/vendor", label: "Dashboard", icon: "📊", exact: true },
  { path: "/vendor/orders", label: "Orders", icon: "📦" },
  { path: "/vendor/menu", label: "Menu", icon: "📋" },
  { path: "/vendor/analytics", label: "Analytics", icon: "📈" },
  { path: "/vendor/reviews", label: "Reviews", icon: "⭐" },
  { path: "/vendor/settings", label: "Settings", icon: "⚙️" },
];

export default function VendorDashboard() {
  const { user } = useAuth();
  const profile = user?.profile || {};

  return (
    <DashboardLayout navItems={navItems} roleLabel="Vendor" roleColor="var(--accent)">
      <div className="topbar">
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800 }}>{profile.restaurantName}</h1>
          <p style={{ color: "var(--text-secondary)", fontSize: 14 }}>
            {profile.cuisine} • ⭐ {profile.rating} • {profile.totalOrders?.toLocaleString()} orders
          </p>
        </div>
        <div className="topbar-right">
          <span className="badge badge-success">Open</span>
          <span className="badge badge-info">Vendor Account</span>
          <div className="avatar" style={{ background: "var(--accent)" }}>{user?.avatar}</div>
        </div>
      </div>

      <div className="grid-4 fade-in">
        <div className="stat-card">
          <div className="stat-label">Today's Orders</div>
          <div className="stat-value" style={{ color: "var(--primary)" }}>
            {profile.activeOrders?.length || 0}
          </div>
          <div className="stat-change positive">+12% from yesterday</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Total Revenue</div>
          <div className="stat-value" style={{ color: "var(--success)" }}>
            ${profile.revenue?.toLocaleString()}
          </div>
          <div className="stat-change positive">+8.2% this month</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Menu Items</div>
          <div className="stat-value">{profile.menu?.length || 0}</div>
          <div className="stat-change">{profile.menu?.filter(m => m.available).length} available</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Rating</div>
          <div className="stat-value" style={{ color: "var(--warning)" }}>⭐ {profile.rating}</div>
          <div className="stat-change positive">Top 5% in area</div>
        </div>
      </div>

      {/* Active Orders */}
      <div className="card slide-up" style={{ marginTop: 24 }}>
        <div className="card-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h3 className="card-title">Active Orders</h3>
            <p className="card-subtitle">Orders that need your attention</p>
          </div>
          <span className="badge badge-warning">{profile.activeOrders?.length || 0} pending</span>
        </div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {profile.activeOrders?.map((order) => (
                <tr key={order.id}>
                  <td style={{ fontWeight: 600 }}>{order.id}</td>
                  <td>{order.customer}</td>
                  <td>{order.items} items</td>
                  <td style={{ fontWeight: 600 }}>${order.total.toFixed(2)}</td>
                  <td>
                    <span className={`badge ${order.status === "preparing" ? "badge-warning" : "badge-success"}`}>
                      {order.status === "preparing" ? "Preparing" : "Ready"}
                    </span>
                  </td>
                  <td>
                    <button className="btn btn-primary btn-sm">
                      {order.status === "preparing" ? "Mark Ready" : "Hand Off"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Menu Overview */}
      <div className="card slide-up" style={{ marginTop: 24 }}>
        <div className="card-header">
          <h3 className="card-title">Menu Quick View</h3>
        </div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {profile.menu?.map((item) => (
            <div key={item.id} style={{
              padding: "10px 16px", borderRadius: "var(--radius-sm)",
              border: "1px solid var(--border)", display: "flex",
              alignItems: "center", gap: 10, background: item.available ? "white" : "#F9FAFB"
            }}>
              <span className={`status-dot ${item.available ? "active" : "inactive"}`} />
              <span style={{ fontSize: 14, fontWeight: 500 }}>{item.name}</span>
              <span style={{ fontSize: 13, color: "var(--text-secondary)" }}>${item.price}</span>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
