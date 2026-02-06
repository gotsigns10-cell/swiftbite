import React from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";

const navItems = [
  { path: "/vendor", label: "Dashboard", icon: "📊", exact: true },
  { path: "/vendor/orders", label: "Orders", icon: "📦" },
  { path: "/vendor/menu", label: "Menu", icon: "📋" },
  { path: "/vendor/analytics", label: "Analytics", icon: "📈" },
  { path: "/vendor/reviews", label: "Reviews", icon: "⭐" },
  { path: "/vendor/settings", label: "Settings", icon: "⚙️" },
];

const weeklyData = [
  { day: "Mon", orders: 42, revenue: 1680 },
  { day: "Tue", orders: 38, revenue: 1520 },
  { day: "Wed", orders: 55, revenue: 2200 },
  { day: "Thu", orders: 47, revenue: 1880 },
  { day: "Fri", orders: 68, revenue: 2720 },
  { day: "Sat", orders: 82, revenue: 3280 },
  { day: "Sun", orders: 71, revenue: 2840 },
];

const topItems = [
  { name: "Classic Burger", orders: 245, revenue: 3182, pct: 28 },
  { name: "Truffle Fries", orders: 198, revenue: 1780, pct: 22 },
  { name: "Caesar Salad", orders: 156, revenue: 1638, pct: 17 },
  { name: "Chocolate Lava Cake", orders: 134, revenue: 1339, pct: 15 },
  { name: "BBQ Ribs", orders: 98, revenue: 2253, pct: 11 },
];

const maxRevenue = Math.max(...weeklyData.map(d => d.revenue));

export default function VendorAnalytics() {
  return (
    <DashboardLayout navItems={navItems} roleLabel="Vendor" roleColor="var(--accent)">
      <div className="page-header">
        <h1>Analytics</h1>
        <p>Track your restaurant's performance</p>
      </div>

      <div className="grid-4" style={{ marginBottom: 24 }}>
        <div className="stat-card">
          <div className="stat-label">This Week</div>
          <div className="stat-value" style={{ color: "var(--primary)" }}>403</div>
          <div className="stat-change positive">+15% vs last week</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Weekly Revenue</div>
          <div className="stat-value" style={{ color: "var(--success)" }}>$16,120</div>
          <div className="stat-change positive">+12% vs last week</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Avg Order Value</div>
          <div className="stat-value">$40.00</div>
          <div className="stat-change positive">+$2.50</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Completion Rate</div>
          <div className="stat-value" style={{ color: "var(--accent)" }}>96.8%</div>
          <div className="stat-change positive">+0.5%</div>
        </div>
      </div>

      <div className="grid-2">
        {/* Revenue chart (bar) */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Weekly Revenue</h3>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 12, height: 200, padding: "16px 0" }}>
            {weeklyData.map((d, i) => (
              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{ fontSize: 11, fontWeight: 600, marginBottom: 4 }}>${(d.revenue / 1000).toFixed(1)}k</div>
                <div style={{
                  width: "100%", borderRadius: "4px 4px 0 0",
                  background: `linear-gradient(to top, var(--primary), var(--primary-light))`,
                  height: `${(d.revenue / maxRevenue) * 150}px`,
                  transition: "height 0.3s ease"
                }} />
                <div style={{ fontSize: 12, color: "var(--text-secondary)", marginTop: 8 }}>{d.day}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Top items */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Top Selling Items</h3>
          </div>
          <div>
            {topItems.map((item, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: 12,
                padding: "10px 0", borderBottom: i < topItems.length - 1 ? "1px solid var(--border)" : "none"
              }}>
                <div style={{
                  width: 28, height: 28, borderRadius: "50%",
                  background: i === 0 ? "var(--primary)" : "var(--bg)",
                  color: i === 0 ? "white" : "var(--text-secondary)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 12, fontWeight: 700
                }}>{i + 1}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{item.name}</div>
                  <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>{item.orders} orders</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>${item.revenue.toLocaleString()}</div>
                  <div style={{ fontSize: 12, color: "var(--success)" }}>{item.pct}%</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
