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

const monthlyData = [
  { month: "Sep", users: 12400, orders: 68900, revenue: 892000 },
  { month: "Oct", users: 13100, orders: 72400, revenue: 945000 },
  { month: "Nov", users: 13800, orders: 78200, revenue: 1024000 },
  { month: "Dec", users: 14500, orders: 82100, revenue: 1098000 },
  { month: "Jan", users: 15100, orders: 86400, revenue: 1178000 },
  { month: "Feb", users: 15420, orders: 89750, revenue: 1245680 },
];

const topVendors = [
  { name: "Burger Palace", orders: 3420, revenue: 128500, growth: "+12%" },
  { name: "Sushi Express", orders: 2180, revenue: 95000, growth: "+18%" },
  { name: "Pizza Planet", orders: 2800, revenue: 98000, growth: "+8%" },
  { name: "Curry Corner", orders: 1560, revenue: 62000, growth: "+22%" },
  { name: "SwiftBite Demo Kitchen", orders: 1247, revenue: 48920, growth: "+15%" },
];

const maxRevenue = Math.max(...monthlyData.map(d => d.revenue));

export default function AdminAnalytics() {
  return (
    <DashboardLayout navItems={navItems} roleLabel="Super Admin" roleColor="var(--secondary)">
      <div className="page-header">
        <h1>Platform Analytics</h1>
        <p>Comprehensive overview of platform performance</p>
      </div>

      <div className="grid-4" style={{ marginBottom: 24 }}>
        <div className="stat-card">
          <div className="stat-label">Monthly Revenue</div>
          <div className="stat-value" style={{ color: "var(--success)" }}>$1.24M</div>
          <div className="stat-change positive">+15.3% MoM</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Monthly Orders</div>
          <div className="stat-value" style={{ color: "var(--primary)" }}>89.7K</div>
          <div className="stat-change positive">+3.9% MoM</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">User Growth</div>
          <div className="stat-value" style={{ color: "var(--info)" }}>+2.1%</div>
          <div className="stat-change positive">320 new users</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Vendor Satisfaction</div>
          <div className="stat-value" style={{ color: "var(--accent)" }}>94%</div>
          <div className="stat-change positive">+2%</div>
        </div>
      </div>

      <div className="grid-2" style={{ marginBottom: 24 }}>
        {/* Revenue Trend */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Revenue Trend (6 Months)</h3>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 12, height: 200, padding: "16px 0" }}>
            {monthlyData.map((d, i) => (
              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{ fontSize: 10, fontWeight: 600, marginBottom: 4 }}>${(d.revenue / 1000).toFixed(0)}K</div>
                <div style={{
                  width: "100%", borderRadius: "4px 4px 0 0",
                  background: `linear-gradient(to top, var(--success), #34D399)`,
                  height: `${(d.revenue / maxRevenue) * 150}px`,
                  transition: "height 0.3s ease"
                }} />
                <div style={{ fontSize: 12, color: "var(--text-secondary)", marginTop: 8 }}>{d.month}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Vendors */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Top Performing Vendors</h3>
          </div>
          <div>
            {topVendors.map((v, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: 12,
                padding: "10px 0", borderBottom: i < topVendors.length - 1 ? "1px solid var(--border)" : "none"
              }}>
                <div style={{
                  width: 28, height: 28, borderRadius: "50%",
                  background: i === 0 ? "var(--primary)" : i === 1 ? "var(--accent)" : "var(--bg)",
                  color: i < 2 ? "white" : "var(--text-secondary)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 12, fontWeight: 700
                }}>{i + 1}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{v.name}</div>
                  <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>{v.orders.toLocaleString()} orders</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>${v.revenue.toLocaleString()}</div>
                  <div style={{ fontSize: 12, color: "var(--success)" }}>{v.growth}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Platform Key Metrics</h3>
        </div>
        <div className="grid-3">
          {[
            { label: "Avg Delivery Time", value: "28 min", trend: "-3 min", positive: true },
            { label: "Customer Retention", value: "78%", trend: "+4%", positive: true },
            { label: "Order Completion", value: "97.9%", trend: "+0.3%", positive: true },
            { label: "Support Tickets/Day", value: "42", trend: "-8", positive: true },
            { label: "Vendor Churn Rate", value: "1.2%", trend: "-0.3%", positive: true },
            { label: "Platform Commission", value: "$186K", trend: "+12%", positive: true },
          ].map((m, i) => (
            <div key={i} style={{ padding: 16, textAlign: "center" }}>
              <div style={{ fontSize: 24, fontWeight: 800 }}>{m.value}</div>
              <div style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 2 }}>{m.label}</div>
              <div style={{ fontSize: 12, color: m.positive ? "var(--success)" : "var(--danger)", marginTop: 4 }}>
                {m.trend}
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
