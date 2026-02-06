import React from "react";
import { useAuth } from "../../context/AuthContext";
import DashboardLayout from "../../components/layout/DashboardLayout";

const navItems = [
  { path: "/customer", label: "Dashboard", icon: "📊", exact: true },
  { path: "/customer/restaurants", label: "Restaurants", icon: "🍕" },
  { path: "/customer/orders", label: "My Orders", icon: "📦" },
  { path: "/customer/favorites", label: "Favorites", icon: "❤️" },
  { path: "/customer/wallet", label: "Wallet", icon: "💳" },
  { path: "/customer/profile", label: "Profile", icon: "👤" },
];

export default function CustomerDashboard() {
  const { user } = useAuth();
  const profile = user?.profile || {};

  return (
    <DashboardLayout navItems={navItems} roleLabel="Customer" roleColor="var(--primary)">
      <div className="topbar">
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800 }}>Welcome back, {user?.name}!</h1>
          <p style={{ color: "var(--text-secondary)", fontSize: 14 }}>Here's what's happening with your orders</p>
        </div>
        <div className="topbar-right">
          <span className="badge badge-info">Customer Account</span>
          <div className="avatar">{user?.avatar}</div>
        </div>
      </div>

      <div className="grid-4 fade-in">
        <div className="stat-card">
          <div className="stat-label">Active Orders</div>
          <div className="stat-value" style={{ color: "var(--primary)" }}>
            {profile.orderHistory?.filter(o => o.status !== "delivered").length || 0}
          </div>
          <div className="stat-change positive">Being delivered now</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Total Orders</div>
          <div className="stat-value">{profile.orderHistory?.length || 0}</div>
          <div className="stat-change positive">+2 this week</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Wallet Balance</div>
          <div className="stat-value" style={{ color: "var(--success)" }}>${profile.wallet?.toFixed(2)}</div>
          <div className="stat-change">Available to spend</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Favorites</div>
          <div className="stat-value" style={{ color: "var(--warning)" }}>{profile.favoriteRestaurants?.length || 0}</div>
          <div className="stat-change">Saved restaurants</div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="card slide-up" style={{ marginTop: 24 }}>
        <div className="card-header">
          <h3 className="card-title">Recent Orders</h3>
          <p className="card-subtitle">Your latest order activity</p>
        </div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Restaurant</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {profile.orderHistory?.map((order) => (
                <tr key={order.id}>
                  <td style={{ fontWeight: 600 }}>{order.id}</td>
                  <td>{order.restaurant}</td>
                  <td>${order.total.toFixed(2)}</td>
                  <td>
                    <span className={`badge ${order.status === "delivered" ? "badge-success" : order.status === "in_transit" ? "badge-warning" : "badge-info"}`}>
                      {order.status === "delivered" ? "Delivered" : order.status === "in_transit" ? "In Transit" : order.status}
                    </span>
                  </td>
                  <td style={{ color: "var(--text-secondary)" }}>{order.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Favorite Restaurants */}
      <div className="card slide-up" style={{ marginTop: 24 }}>
        <div className="card-header">
          <h3 className="card-title">Favorite Restaurants</h3>
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          {profile.favoriteRestaurants?.map((name, i) => (
            <div key={i} style={{
              padding: "16px 24px", borderRadius: "var(--radius-sm)",
              border: "1px solid var(--border)", background: "var(--bg)",
              display: "flex", alignItems: "center", gap: 12
            }}>
              <span style={{ fontSize: 24 }}>🍽️</span>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{name}</div>
                <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>⭐ 4.{5 + i}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
