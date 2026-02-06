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

const vendors = [
  { id: "VND-001", name: "SwiftBite Demo Kitchen", owner: "Demo Vendor", cuisine: "American Fusion", rating: 4.7, orders: 1247, revenue: 48920, status: "approved" },
  { id: "VND-002", name: "Burger Palace", owner: "Bob's Burgers LLC", cuisine: "American", rating: 4.8, orders: 3420, revenue: 128500, status: "approved" },
  { id: "VND-003", name: "Sushi Express", owner: "Tokyo Eats Inc", cuisine: "Japanese", rating: 4.9, orders: 2180, revenue: 95000, status: "approved" },
  { id: "VND-004", name: "Taco Fiesta", owner: "Maria's Kitchen", cuisine: "Mexican", rating: 4.5, orders: 890, revenue: 32400, status: "pending" },
  { id: "VND-005", name: "Curry Corner", owner: "Spice Route LLC", cuisine: "Indian", rating: 4.7, orders: 1560, revenue: 62000, status: "approved" },
  { id: "VND-006", name: "Green Bowl", owner: "Fresh Eats Co", cuisine: "Healthy", rating: 4.8, orders: 780, revenue: 28900, status: "pending" },
  { id: "VND-007", name: "Pizza Planet", owner: "Slice Heaven Inc", cuisine: "Italian", rating: 4.3, orders: 2800, revenue: 98000, status: "suspended" },
];

export default function AdminVendors() {
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = statusFilter === "all" ? vendors : vendors.filter(v => v.status === statusFilter);

  return (
    <DashboardLayout navItems={navItems} roleLabel="Super Admin" roleColor="var(--secondary)">
      <div className="page-header">
        <h1>Vendor Management</h1>
        <p>Approve, monitor, and manage restaurant partners</p>
      </div>

      <div className="grid-4" style={{ marginBottom: 24 }}>
        <div className="stat-card">
          <div className="stat-label">Total Vendors</div>
          <div className="stat-value">342</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Approved</div>
          <div className="stat-value" style={{ color: "var(--success)" }}>318</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Pending Approval</div>
          <div className="stat-value" style={{ color: "var(--warning)" }}>12</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Suspended</div>
          <div className="stat-value" style={{ color: "var(--danger)" }}>12</div>
        </div>
      </div>

      <div className="card">
        <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
          {["all", "approved", "pending", "suspended"].map(s => (
            <button
              key={s}
              className={`btn btn-sm ${statusFilter === s ? "btn-primary" : "btn-outline"}`}
              onClick={() => setStatusFilter(s)}
            >{s.charAt(0).toUpperCase() + s.slice(1)}</button>
          ))}
        </div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Restaurant</th>
                <th>Owner</th>
                <th>Cuisine</th>
                <th>Rating</th>
                <th>Orders</th>
                <th>Revenue</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(v => (
                <tr key={v.id}>
                  <td style={{ fontWeight: 600, fontSize: 13 }}>{v.id}</td>
                  <td style={{ fontWeight: 600 }}>{v.name}</td>
                  <td style={{ color: "var(--text-secondary)" }}>{v.owner}</td>
                  <td><span className="badge badge-neutral">{v.cuisine}</span></td>
                  <td>⭐ {v.rating}</td>
                  <td>{v.orders.toLocaleString()}</td>
                  <td style={{ fontWeight: 600 }}>${v.revenue.toLocaleString()}</td>
                  <td>
                    <span className={`badge ${v.status === "approved" ? "badge-success" : v.status === "pending" ? "badge-warning" : "badge-danger"}`}>
                      {v.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button className="btn btn-outline btn-sm">View</button>
                      {v.status === "pending" && (
                        <button className="btn btn-success btn-sm">Approve</button>
                      )}
                      {v.status === "approved" && (
                        <button className="btn btn-sm" style={{ color: "var(--danger)", border: "1px solid var(--danger)", borderRadius: "var(--radius-sm)" }}>Suspend</button>
                      )}
                      {v.status === "suspended" && (
                        <button className="btn btn-sm" style={{ color: "var(--success)", border: "1px solid var(--success)", borderRadius: "var(--radius-sm)" }}>Reinstate</button>
                      )}
                    </div>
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
