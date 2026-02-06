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

export default function CustomerProfile() {
  const { user } = useAuth();
  const profile = user?.profile || {};

  return (
    <DashboardLayout navItems={navItems} roleLabel="Customer" roleColor="var(--primary)">
      <div className="page-header">
        <h1>My Profile</h1>
        <p>Manage your account settings</p>
      </div>

      <div className="grid-2">
        <div className="card">
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
            <div className="avatar" style={{ width: 64, height: 64, fontSize: 24 }}>{user?.avatar}</div>
            <div>
              <h3 style={{ fontWeight: 700, fontSize: 18 }}>{user?.name}</h3>
              <p style={{ color: "var(--text-secondary)", fontSize: 14 }}>{user?.email}</p>
              <span className="badge badge-success" style={{ marginTop: 4 }}>Verified Account</span>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input className="form-input" defaultValue={user?.name} readOnly />
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input className="form-input" defaultValue={user?.email} readOnly />
          </div>
          <div className="form-group">
            <label className="form-label">Phone</label>
            <input className="form-input" defaultValue={profile.phone} readOnly />
          </div>
          <div className="form-group">
            <label className="form-label">Delivery Address</label>
            <input className="form-input" defaultValue={profile.address} readOnly />
          </div>
          <button className="btn btn-primary">Update Profile</button>
        </div>

        <div>
          <div className="card" style={{ marginBottom: 16 }}>
            <h3 className="card-title">Account Stats</h3>
            <div style={{ marginTop: 16 }}>
              {[
                { label: "Member Since", value: "January 2026" },
                { label: "Total Orders", value: profile.orderHistory?.length || 0 },
                { label: "Wallet Balance", value: `$${profile.wallet?.toFixed(2)}` },
                { label: "Reward Points", value: "245 pts" },
              ].map((s, i) => (
                <div key={i} style={{
                  display: "flex", justifyContent: "space-between",
                  padding: "10px 0", borderBottom: i < 3 ? "1px solid var(--border)" : "none"
                }}>
                  <span style={{ color: "var(--text-secondary)", fontSize: 14 }}>{s.label}</span>
                  <span style={{ fontWeight: 600, fontSize: 14 }}>{s.value}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="card">
            <h3 className="card-title">Preferences</h3>
            <div style={{ marginTop: 16 }}>
              {[
                { label: "Push Notifications", value: "Enabled" },
                { label: "Email Updates", value: "Weekly" },
                { label: "Language", value: "English" },
                { label: "Currency", value: "USD ($)" },
              ].map((s, i) => (
                <div key={i} style={{
                  display: "flex", justifyContent: "space-between",
                  padding: "10px 0", borderBottom: i < 3 ? "1px solid var(--border)" : "none"
                }}>
                  <span style={{ color: "var(--text-secondary)", fontSize: 14 }}>{s.label}</span>
                  <span style={{ fontWeight: 600, fontSize: 14 }}>{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
