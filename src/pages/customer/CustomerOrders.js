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

const allOrders = [
  { id: "ORD-1001", restaurant: "Burger Palace", items: ["Classic Burger x2", "Fries"], total: 24.99, status: "delivered", date: "2026-02-01", deliveryTime: "24 min" },
  { id: "ORD-1002", restaurant: "Pasta House", items: ["Spaghetti Carbonara", "Garlic Bread", "Tiramisu"], total: 32.50, status: "delivered", date: "2026-02-03", deliveryTime: "31 min" },
  { id: "ORD-1003", restaurant: "Sushi Express", items: ["Dragon Roll", "Miso Soup", "Edamame"], total: 45.00, status: "in_transit", date: "2026-02-06", deliveryTime: "Est. 15 min" },
  { id: "ORD-1004", restaurant: "Taco Fiesta", items: ["Burrito Bowl", "Chips & Guac"], total: 18.75, status: "preparing", date: "2026-02-06", deliveryTime: "Est. 25 min" },
];

const statusConfig = {
  delivered: { label: "Delivered", badge: "badge-success", icon: "✅" },
  in_transit: { label: "In Transit", badge: "badge-warning", icon: "🚗" },
  preparing: { label: "Preparing", badge: "badge-info", icon: "👨‍🍳" },
  cancelled: { label: "Cancelled", badge: "badge-danger", icon: "❌" },
};

export default function CustomerOrders() {
  const { user } = useAuth();

  return (
    <DashboardLayout navItems={navItems} roleLabel="Customer" roleColor="var(--primary)">
      <div className="page-header">
        <h1>My Orders</h1>
        <p>Track and manage all your orders, {user?.name}</p>
      </div>

      <div className="grid-3" style={{ marginBottom: 24 }}>
        <div className="stat-card">
          <div className="stat-label">Active Orders</div>
          <div className="stat-value" style={{ color: "var(--primary)" }}>2</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Completed</div>
          <div className="stat-value" style={{ color: "var(--success)" }}>2</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Total Spent</div>
          <div className="stat-value">$121.24</div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {allOrders.map((order) => {
          const config = statusConfig[order.status];
          return (
            <div key={order.id} className="card fade-in" style={{ padding: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                    <span style={{ fontWeight: 700, fontSize: 16 }}>{order.id}</span>
                    <span className={`badge ${config.badge}`}>
                      {config.icon} {config.label}
                    </span>
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}>{order.restaurant}</div>
                  <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>
                    {order.items.join(" · ")}
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontWeight: 700, fontSize: 18 }}>${order.total.toFixed(2)}</div>
                  <div style={{ fontSize: 12, color: "var(--text-secondary)", marginTop: 4 }}>{order.date}</div>
                  <div style={{ fontSize: 12, color: "var(--text-light)", marginTop: 2 }}>🕐 {order.deliveryTime}</div>
                </div>
              </div>
              {order.status === "in_transit" && (
                <div style={{
                  marginTop: 16, padding: "12px 16px", borderRadius: "var(--radius-sm)",
                  background: "#FEF3C7", display: "flex", alignItems: "center", gap: 8
                }}>
                  <span style={{ fontSize: 16 }}>🚗</span>
                  <span style={{ fontSize: 13, fontWeight: 500 }}>Your order is on its way! Estimated arrival in 15 minutes.</span>
                </div>
              )}
              {order.status === "preparing" && (
                <div style={{
                  marginTop: 16, padding: "12px 16px", borderRadius: "var(--radius-sm)",
                  background: "#DBEAFE", display: "flex", alignItems: "center", gap: 8
                }}>
                  <span style={{ fontSize: 16 }}>👨‍🍳</span>
                  <span style={{ fontSize: 13, fontWeight: 500 }}>The restaurant is preparing your order.</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </DashboardLayout>
  );
}
