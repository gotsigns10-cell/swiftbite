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

export default function VendorSettings() {
  const { user } = useAuth();
  const profile = user?.profile || {};

  return (
    <DashboardLayout navItems={navItems} roleLabel="Vendor" roleColor="var(--accent)">
      <div className="page-header">
        <h1>Restaurant Settings</h1>
        <p>Manage your restaurant profile and preferences</p>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3 className="card-title" style={{ marginBottom: 20 }}>Restaurant Profile</h3>
          <div className="form-group">
            <label className="form-label">Restaurant Name</label>
            <input className="form-input" defaultValue={profile.restaurantName} readOnly />
          </div>
          <div className="form-group">
            <label className="form-label">Cuisine Type</label>
            <input className="form-input" defaultValue={profile.cuisine} readOnly />
          </div>
          <div className="form-group">
            <label className="form-label">Phone</label>
            <input className="form-input" defaultValue={profile.phone} readOnly />
          </div>
          <div className="form-group">
            <label className="form-label">Address</label>
            <input className="form-input" defaultValue={profile.address} readOnly />
          </div>
          <button className="btn btn-primary">Save Changes</button>
        </div>

        <div>
          <div className="card" style={{ marginBottom: 16 }}>
            <h3 className="card-title" style={{ marginBottom: 16 }}>Operating Hours</h3>
            {[
              { day: "Monday - Friday", hours: "10:00 AM - 10:00 PM" },
              { day: "Saturday", hours: "9:00 AM - 11:00 PM" },
              { day: "Sunday", hours: "10:00 AM - 9:00 PM" },
            ].map((h, i) => (
              <div key={i} style={{
                display: "flex", justifyContent: "space-between",
                padding: "10px 0", borderBottom: i < 2 ? "1px solid var(--border)" : "none"
              }}>
                <span style={{ fontSize: 14, fontWeight: 500 }}>{h.day}</span>
                <span style={{ fontSize: 14, color: "var(--text-secondary)" }}>{h.hours}</span>
              </div>
            ))}
          </div>
          <div className="card" style={{ marginBottom: 16 }}>
            <h3 className="card-title" style={{ marginBottom: 16 }}>Delivery Settings</h3>
            {[
              { label: "Delivery Radius", value: "5 miles" },
              { label: "Min Order Amount", value: "$10.00" },
              { label: "Delivery Fee", value: "$2.99" },
              { label: "Avg Prep Time", value: "20-30 min" },
            ].map((s, i) => (
              <div key={i} style={{
                display: "flex", justifyContent: "space-between",
                padding: "10px 0", borderBottom: i < 3 ? "1px solid var(--border)" : "none"
              }}>
                <span style={{ fontSize: 14, color: "var(--text-secondary)" }}>{s.label}</span>
                <span style={{ fontSize: 14, fontWeight: 600 }}>{s.value}</span>
              </div>
            ))}
          </div>
          <div className="card">
            <h3 className="card-title" style={{ marginBottom: 16 }}>Payment Info</h3>
            {[
              { label: "Bank Account", value: "****4521" },
              { label: "Payout Schedule", value: "Weekly" },
              { label: "Next Payout", value: "Feb 10, 2026" },
            ].map((s, i) => (
              <div key={i} style={{
                display: "flex", justifyContent: "space-between",
                padding: "10px 0", borderBottom: i < 2 ? "1px solid var(--border)" : "none"
              }}>
                <span style={{ fontSize: 14, color: "var(--text-secondary)" }}>{s.label}</span>
                <span style={{ fontSize: 14, fontWeight: 600 }}>{s.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
