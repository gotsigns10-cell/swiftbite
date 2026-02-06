import React, { useState } from "react";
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

export default function VendorMenu() {
  const { user } = useAuth();
  const menu = user?.profile?.menu || [];
  const [filterCategory, setFilterCategory] = useState("All");

  const categories = ["All", ...new Set(menu.map(m => m.category))];
  const filtered = filterCategory === "All" ? menu : menu.filter(m => m.category === filterCategory);

  return (
    <DashboardLayout navItems={navItems} roleLabel="Vendor" roleColor="var(--accent)">
      <div className="page-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
        <div>
          <h1>Menu Management</h1>
          <p>Add, edit, and manage your restaurant menu</p>
        </div>
        <button className="btn btn-primary">+ Add Item</button>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
        {categories.map(c => (
          <button
            key={c}
            className={`btn btn-sm ${filterCategory === c ? "btn-primary" : "btn-outline"}`}
            onClick={() => setFilterCategory(c)}
          >{c}</button>
        ))}
      </div>

      <div className="card">
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Item Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(item => (
                <tr key={item.id}>
                  <td style={{ fontWeight: 600, fontSize: 13, color: "var(--text-secondary)" }}>{item.id}</td>
                  <td style={{ fontWeight: 600 }}>{item.name}</td>
                  <td>
                    <span className="badge badge-neutral">{item.category}</span>
                  </td>
                  <td style={{ fontWeight: 600 }}>${item.price.toFixed(2)}</td>
                  <td>
                    <span className={`badge ${item.available ? "badge-success" : "badge-danger"}`}>
                      {item.available ? "Available" : "Unavailable"}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button className="btn btn-outline btn-sm">Edit</button>
                      <button className="btn btn-sm" style={{
                        color: item.available ? "var(--danger)" : "var(--success)",
                        border: `1px solid ${item.available ? "var(--danger)" : "var(--success)"}`,
                        borderRadius: "var(--radius-sm)"
                      }}>
                        {item.available ? "Disable" : "Enable"}
                      </button>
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
