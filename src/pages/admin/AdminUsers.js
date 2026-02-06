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

const users = [
  { id: "USR-001", name: "Demo Customer", email: "customer@swiftbite.demo", role: "customer", status: "active", orders: 47, joined: "2026-01-15" },
  { id: "USR-002", name: "Jane Smith", email: "jane@example.com", role: "customer", status: "active", orders: 23, joined: "2026-01-18" },
  { id: "USR-003", name: "Mike Johnson", email: "mike@example.com", role: "customer", status: "active", orders: 12, joined: "2026-01-20" },
  { id: "USR-004", name: "Sarah Williams", email: "sarah@example.com", role: "customer", status: "suspended", orders: 5, joined: "2026-01-22" },
  { id: "USR-005", name: "Tom Brown", email: "tom@example.com", role: "customer", status: "active", orders: 31, joined: "2026-01-25" },
  { id: "USR-006", name: "Lisa Davis", email: "lisa@example.com", role: "customer", status: "active", orders: 8, joined: "2026-02-01" },
  { id: "USR-007", name: "Chris Wilson", email: "chris@example.com", role: "customer", status: "inactive", orders: 0, joined: "2026-02-03" },
];

export default function AdminUsers() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = users.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || u.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <DashboardLayout navItems={navItems} roleLabel="Super Admin" roleColor="var(--secondary)">
      <div className="page-header">
        <h1>User Management</h1>
        <p>View and manage all registered customers</p>
      </div>

      <div className="grid-3" style={{ marginBottom: 24 }}>
        <div className="stat-card">
          <div className="stat-label">Total Users</div>
          <div className="stat-value">15,420</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Active Users</div>
          <div className="stat-value" style={{ color: "var(--success)" }}>14,890</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">New This Month</div>
          <div className="stat-value" style={{ color: "var(--primary)" }}>234</div>
        </div>
      </div>

      <div className="card">
        <div style={{ display: "flex", gap: 16, marginBottom: 20 }}>
          <input
            className="form-input"
            placeholder="Search users..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ maxWidth: 300 }}
          />
          <div style={{ display: "flex", gap: 8 }}>
            {["all", "active", "suspended", "inactive"].map(s => (
              <button
                key={s}
                className={`btn btn-sm ${statusFilter === s ? "btn-primary" : "btn-outline"}`}
                onClick={() => setStatusFilter(s)}
              >{s.charAt(0).toUpperCase() + s.slice(1)}</button>
            ))}
          </div>
        </div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>User ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Orders</th>
                <th>Status</th>
                <th>Joined</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(u => (
                <tr key={u.id}>
                  <td style={{ fontWeight: 600, fontSize: 13 }}>{u.id}</td>
                  <td style={{ fontWeight: 500 }}>{u.name}</td>
                  <td style={{ color: "var(--text-secondary)" }}>{u.email}</td>
                  <td>{u.orders}</td>
                  <td>
                    <span className={`badge ${u.status === "active" ? "badge-success" : u.status === "suspended" ? "badge-danger" : "badge-neutral"}`}>
                      {u.status}
                    </span>
                  </td>
                  <td style={{ color: "var(--text-secondary)" }}>{u.joined}</td>
                  <td>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button className="btn btn-outline btn-sm">View</button>
                      {u.status === "active" ? (
                        <button className="btn btn-sm" style={{ color: "var(--danger)", border: "1px solid var(--danger)", borderRadius: "var(--radius-sm)" }}>Suspend</button>
                      ) : (
                        <button className="btn btn-sm" style={{ color: "var(--success)", border: "1px solid var(--success)", borderRadius: "var(--radius-sm)" }}>Activate</button>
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
