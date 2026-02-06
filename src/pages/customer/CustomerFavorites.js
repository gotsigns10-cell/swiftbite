import React from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";

const navItems = [
  { path: "/customer", label: "Dashboard", icon: "📊", exact: true },
  { path: "/customer/restaurants", label: "Restaurants", icon: "🍕" },
  { path: "/customer/orders", label: "My Orders", icon: "📦" },
  { path: "/customer/favorites", label: "Favorites", icon: "❤️" },
  { path: "/customer/wallet", label: "Wallet", icon: "💳" },
  { path: "/customer/profile", label: "Profile", icon: "👤" },
];

const favorites = [
  { id: 1, name: "Burger Palace", cuisine: "American", rating: 4.8, orders: 12, lastOrder: "2 days ago", image: "🍔" },
  { id: 2, name: "Pasta House", cuisine: "Italian", rating: 4.6, orders: 8, lastOrder: "3 days ago", image: "🍝" },
  { id: 3, name: "Sushi Express", cuisine: "Japanese", rating: 4.9, orders: 5, lastOrder: "Today", image: "🍣" },
];

export default function CustomerFavorites() {
  return (
    <DashboardLayout navItems={navItems} roleLabel="Customer" roleColor="var(--primary)">
      <div className="page-header">
        <h1>My Favorites</h1>
        <p>Restaurants you love — quick reorder anytime</p>
      </div>

      <div className="grid-3">
        {favorites.map(r => (
          <div key={r.id} className="card fade-in" style={{ padding: 0, overflow: "hidden" }}>
            <div style={{
              height: 100, background: "linear-gradient(135deg, #FFF5F0, #FFF)",
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 48
            }}>
              {r.image}
            </div>
            <div style={{ padding: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <h3 style={{ fontWeight: 700 }}>{r.name}</h3>
                <button style={{ fontSize: 20, color: "var(--danger)" }}>❤️</button>
              </div>
              <p style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 4 }}>
                {r.cuisine} • ⭐ {r.rating}
              </p>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, fontSize: 12, color: "var(--text-light)" }}>
                <span>{r.orders} orders</span>
                <span>Last: {r.lastOrder}</span>
              </div>
              <button className="btn btn-primary btn-sm w-full" style={{ marginTop: 12 }}>Reorder</button>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}
