import React, { useState } from "react";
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

const allOrders = [
  { id: "ORD-8920", customer: "Demo Customer", vendor: "Sushi Express", total: 45.00, status: "in_transit", date: "2026-02-06", payment: "wallet" },
  { id: "ORD-8921", customer: "Jane Smith", vendor: "Burger Palace", total: 28.50, status: "preparing", date: "2026-02-06", payment: "card" },
  { id: "ORD-8922", customer: "Mike Johnson", vendor: "SwiftBite Demo Kitchen", total: 10.50, status: "new", date: "2026-02-06", payment: "card" },
  { id: "ORD-8919", customer: "Tom Brown", vendor: "Taco Fiesta", total: 18.75, status: "delivered", date: "2026-02-05", payment: "card" },
  { id: "ORD-8918", customer: "Sarah Williams", vendor: "Curry Corner", total: 32.00, status: "delivered", date: "2026-02-05", payment: "wallet" },
  { id: "ORD-8917", customer: "Lisa Davis", vendor: "Pizza Planet", total: 22.99, status: "cancelled", date: "2026-02-05", payment: "card" },
  { id: "ORD-8916", customer: "Chris Wilson", vendor: "Green Bowl", total: 15.50, status: "delivered", date: "2026-02-04", payment: "card" },
  { id: "ORD-8915", customer: "Demo Customer", vendor: "Burger Palace", total: 24.99, status: "delivered", date: "2026-02-04", payment: "wallet" },
];

export default function AdminOrders() {
  const [statusFilter, setStatusFilter] = useState("all");
  const filtered = statusFilter === "all" ? allOrders : allOrders.filter(o => o.status === statusFilter);

  return (
    <DashboardLayout navItems={navItems} roleLabel="Super Admin" roleColor="var(--secondary)">
      <div className="page-header">
        <h1>All Orders</h1>
        <p>Platform-wide order monitoring</p>
      </div>

      <div className="grid-4" style={{ marginBottom: 24 }}>
        <div className="stat-card">
          <div className="stat-label">Today's Orders</div>
          <div className="stat-value" style={{ color: "var(--primary)" }}>347</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Today's Revenue</div>
          <div className="stat-value" style={{ color: "var(--success)" }}>$12,840</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Avg Order Value</div>
          <div className="stat-value">$37.00</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Cancellation Rate</div>
          <div className="stat-value" style={{ color: "var(--danger)" }}>2.1%</div>
        </div>
      </div>

      <div className="card">
        <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
          {["all", "new", "preparing", "in_transit", "delivered", "cancelled"].map(s => (
            <button
              key={s}
              className={`btn btn-sm ${statusFilter === s ? "btn-primary" : "btn-outline"}`}
              onClick={() => setStatusFilter(s)}
            >{s === "in_transit" ? "In Transit" : s.charAt(0).toUpperCase() + s.slice(1)}</button>
          ))}
        </div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Vendor</th>
                <th>Total</th>
                <th>Payment</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(o => (
                <tr key={o.id}>
                  <td style={{ fontWeight: 600 }}>{o.id}</td>
                  <td>{o.customer}</td>
                  <td>{o.vendor}</td>
                  <td style={{ fontWeight: 600 }}>${o.total.toFixed(2)}</td>
                  <td><span className="badge badge-neutral">{o.payment}</span></td>
                  <td>
                    <span className={`badge ${
                      o.status === "delivered" ? "badge-success" :
                      o.status === "in_transit" ? "badge-warning" :
                      o.status === "preparing" ? "badge-info" :
                      o.status === "new" ? "badge-info" : "badge-danger"
                    }`}>
                      {o.status === "in_transit" ? "In Transit" : o.status.charAt(0).toUpperCase() + o.status.slice(1)}
                    </span>
                  </td>
                  <td style={{ color: "var(--text-secondary)" }}>{o.date}</td>
                  <td>
                    <button className="btn btn-outline btn-sm">Details</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
