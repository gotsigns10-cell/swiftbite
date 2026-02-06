import React from "react";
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

const disputes = [
  {
    id: "DSP-001", orderId: "ORD-8921", customer: "Jane Smith", vendor: "Burger Palace",
    type: "Missing Item", status: "open", priority: "high",
    description: "Customer reports that the Caesar Salad was missing from the order.",
    date: "2026-02-06"
  },
  {
    id: "DSP-002", orderId: "ORD-8917", customer: "Lisa Davis", vendor: "Pizza Planet",
    type: "Wrong Order", status: "open", priority: "medium",
    description: "Customer received pepperoni pizza instead of margherita.",
    date: "2026-02-05"
  },
  {
    id: "DSP-003", orderId: "ORD-8910", customer: "Tom Brown", vendor: "Sushi Express",
    type: "Late Delivery", status: "open", priority: "low",
    description: "Order arrived 45 minutes after estimated delivery time.",
    date: "2026-02-04"
  },
  {
    id: "DSP-004", orderId: "ORD-8905", customer: "Mike Johnson", vendor: "Curry Corner",
    type: "Quality Issue", status: "resolved", priority: "medium",
    description: "Food was cold on arrival. Refund issued.",
    date: "2026-02-03"
  },
  {
    id: "DSP-005", orderId: "ORD-8898", customer: "Sarah Williams", vendor: "Taco Fiesta",
    type: "Overcharge", status: "resolved", priority: "high",
    description: "Customer charged $5 more than menu price. Difference refunded.",
    date: "2026-02-02"
  },
];

const priorityConfig = {
  high: { badge: "badge-danger", label: "High" },
  medium: { badge: "badge-warning", label: "Medium" },
  low: { badge: "badge-info", label: "Low" },
};

export default function AdminDisputes() {
  return (
    <DashboardLayout navItems={navItems} roleLabel="Super Admin" roleColor="var(--secondary)">
      <div className="page-header">
        <h1>Dispute Management</h1>
        <p>Review and resolve customer complaints and disputes</p>
      </div>

      <div className="grid-4" style={{ marginBottom: 24 }}>
        <div className="stat-card">
          <div className="stat-label">Open Disputes</div>
          <div className="stat-value" style={{ color: "var(--danger)" }}>3</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Resolved This Week</div>
          <div className="stat-value" style={{ color: "var(--success)" }}>2</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Avg Resolution Time</div>
          <div className="stat-value">4.2h</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Satisfaction Rate</div>
          <div className="stat-value" style={{ color: "var(--accent)" }}>91%</div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {disputes.map(d => {
          const priority = priorityConfig[d.priority];
          return (
            <div key={d.id} className="card fade-in" style={{
              padding: 20,
              borderLeft: `4px solid ${d.status === "open" ? "var(--danger)" : "var(--success)"}`
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                    <span style={{ fontWeight: 700, fontSize: 16 }}>{d.id}</span>
                    <span className={`badge ${d.status === "open" ? "badge-danger" : "badge-success"}`}>
                      {d.status === "open" ? "Open" : "Resolved"}
                    </span>
                    <span className={`badge ${priority.badge}`}>{priority.label} Priority</span>
                    <span className="badge badge-neutral">{d.type}</span>
                  </div>
                  <p style={{ fontSize: 14, marginBottom: 8 }}>{d.description}</p>
                  <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>
                    <strong>Order:</strong> {d.orderId} · <strong>Customer:</strong> {d.customer} · <strong>Vendor:</strong> {d.vendor}
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 12, color: "var(--text-light)", marginBottom: 8 }}>{d.date}</div>
                  {d.status === "open" ? (
                    <div style={{ display: "flex", gap: 8 }}>
                      <button className="btn btn-success btn-sm">Resolve</button>
                      <button className="btn btn-outline btn-sm">Investigate</button>
                    </div>
                  ) : (
                    <span style={{ fontSize: 13, color: "var(--success)", fontWeight: 500 }}>Closed</span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </DashboardLayout>
  );
}
