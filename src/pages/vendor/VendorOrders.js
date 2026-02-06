import React, { useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";

const navItems = [
  { path: "/vendor", label: "Dashboard", icon: "📊", exact: true },
  { path: "/vendor/orders", label: "Orders", icon: "📦" },
  { path: "/vendor/menu", label: "Menu", icon: "📋" },
  { path: "/vendor/analytics", label: "Analytics", icon: "📈" },
  { path: "/vendor/reviews", label: "Reviews", icon: "⭐" },
  { path: "/vendor/settings", label: "Settings", icon: "⚙️" },
];

const orders = [
  { id: "ORD-1003", customer: "Demo Customer", items: ["Dragon Roll", "Miso Soup", "Edamame"], total: 45.00, status: "preparing", time: "12:30 PM" },
  { id: "ORD-1004", customer: "Jane Smith", items: ["Classic Burger", "Fries"], total: 28.50, status: "ready", time: "12:22 PM" },
  { id: "ORD-1005", customer: "Mike Johnson", items: ["Caesar Salad"], total: 10.50, status: "new", time: "12:35 PM" },
  { id: "ORD-1006", customer: "Sarah Williams", items: ["Truffle Fries", "Chocolate Lava Cake"], total: 18.98, status: "delivered", time: "11:45 AM" },
  { id: "ORD-1007", customer: "Tom Brown", items: ["Classic Burger x2", "Truffle Fries x2"], total: 43.96, status: "delivered", time: "11:20 AM" },
  { id: "ORD-1008", customer: "Lisa Davis", items: ["BBQ Ribs", "Caesar Salad"], total: 33.49, status: "cancelled", time: "11:00 AM" },
];

const statusConfig = {
  new: { label: "New", badge: "badge-info", color: "var(--info)" },
  preparing: { label: "Preparing", badge: "badge-warning", color: "var(--warning)" },
  ready: { label: "Ready", badge: "badge-success", color: "var(--success)" },
  delivered: { label: "Delivered", badge: "badge-neutral", color: "var(--text-secondary)" },
  cancelled: { label: "Cancelled", badge: "badge-danger", color: "var(--danger)" },
};

export default function VendorOrders() {
  const [filter, setFilter] = useState("all");

  const filtered = filter === "all" ? orders : orders.filter(o => o.status === filter);

  return (
    <DashboardLayout navItems={navItems} roleLabel="Vendor" roleColor="var(--accent)">
      <div className="page-header">
        <h1>Orders Management</h1>
        <p>Track and manage incoming orders</p>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
        {[
          { key: "all", label: "All Orders" },
          { key: "new", label: "New" },
          { key: "preparing", label: "Preparing" },
          { key: "ready", label: "Ready" },
          { key: "delivered", label: "Delivered" },
        ].map(f => (
          <button
            key={f.key}
            className={`btn btn-sm ${filter === f.key ? "btn-primary" : "btn-outline"}`}
            onClick={() => setFilter(f.key)}
          >{f.label}</button>
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {filtered.map(order => {
          const config = statusConfig[order.status];
          return (
            <div key={order.id} className="card fade-in" style={{ padding: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                    <span style={{ fontWeight: 700, fontSize: 16 }}>{order.id}</span>
                    <span className={`badge ${config.badge}`}>{config.label}</span>
                    <span style={{ fontSize: 12, color: "var(--text-light)" }}>{order.time}</span>
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 500 }}>Customer: {order.customer}</div>
                  <div style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 4 }}>
                    {order.items.join(" · ")}
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontWeight: 700, fontSize: 18 }}>${order.total.toFixed(2)}</div>
                  <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                    {order.status === "new" && (
                      <button className="btn btn-primary btn-sm">Accept</button>
                    )}
                    {order.status === "preparing" && (
                      <button className="btn btn-success btn-sm">Mark Ready</button>
                    )}
                    {order.status === "ready" && (
                      <button className="btn btn-secondary btn-sm">Hand to Driver</button>
                    )}
                    {(order.status === "new" || order.status === "preparing") && (
                      <button className="btn btn-outline btn-sm" style={{ color: "var(--danger)", borderColor: "var(--danger)" }}>
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </DashboardLayout>
  );
}
