import React, { useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";

const navItems = [
  { path: "/customer", label: "Dashboard", icon: "📊", exact: true },
  { path: "/customer/restaurants", label: "Restaurants", icon: "🍕" },
  { path: "/customer/orders", label: "My Orders", icon: "📦" },
  { path: "/customer/favorites", label: "Favorites", icon: "❤️" },
  { path: "/customer/wallet", label: "Wallet", icon: "💳" },
  { path: "/customer/profile", label: "Profile", icon: "👤" },
];

const restaurants = [
  { id: 1, name: "Burger Palace", cuisine: "American", rating: 4.8, deliveryTime: "20-30 min", priceRange: "$$", image: "🍔", featured: true },
  { id: 2, name: "Pasta House", cuisine: "Italian", rating: 4.6, deliveryTime: "25-35 min", priceRange: "$$", image: "🍝", featured: true },
  { id: 3, name: "Sushi Express", cuisine: "Japanese", rating: 4.9, deliveryTime: "30-40 min", priceRange: "$$$", image: "🍣", featured: false },
  { id: 4, name: "Taco Fiesta", cuisine: "Mexican", rating: 4.5, deliveryTime: "15-25 min", priceRange: "$", image: "🌮", featured: true },
  { id: 5, name: "Curry Corner", cuisine: "Indian", rating: 4.7, deliveryTime: "25-35 min", priceRange: "$$", image: "🍛", featured: false },
  { id: 6, name: "Dragon Wok", cuisine: "Chinese", rating: 4.4, deliveryTime: "20-30 min", priceRange: "$", image: "🥡", featured: false },
  { id: 7, name: "Pizza Planet", cuisine: "Italian", rating: 4.3, deliveryTime: "25-35 min", priceRange: "$$", image: "🍕", featured: true },
  { id: 8, name: "Green Bowl", cuisine: "Healthy", rating: 4.8, deliveryTime: "15-20 min", priceRange: "$$", image: "🥗", featured: false },
  { id: 9, name: "BBQ Smokehouse", cuisine: "American", rating: 4.6, deliveryTime: "30-45 min", priceRange: "$$$", image: "🥩", featured: false },
];

export default function CustomerRestaurants() {
  const [search, setSearch] = useState("");
  const [filterCuisine, setFilterCuisine] = useState("All");

  const cuisines = ["All", ...new Set(restaurants.map(r => r.cuisine))];
  const filtered = restaurants.filter(r => {
    const matchesSearch = r.name.toLowerCase().includes(search.toLowerCase());
    const matchesCuisine = filterCuisine === "All" || r.cuisine === filterCuisine;
    return matchesSearch && matchesCuisine;
  });

  return (
    <DashboardLayout navItems={navItems} roleLabel="Customer" roleColor="var(--primary)">
      <div className="page-header">
        <h1>Restaurants</h1>
        <p>Discover and order from the best restaurants near you</p>
      </div>

      <div style={{ display: "flex", gap: 16, marginBottom: 24 }}>
        <input
          className="form-input"
          placeholder="Search restaurants..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ maxWidth: 320 }}
        />
        <div style={{ display: "flex", gap: 8 }}>
          {cuisines.map(c => (
            <button
              key={c}
              className={`btn btn-sm ${filterCuisine === c ? "btn-primary" : "btn-outline"}`}
              onClick={() => setFilterCuisine(c)}
            >{c}</button>
          ))}
        </div>
      </div>

      <div className="grid-3">
        {filtered.map(r => (
          <div key={r.id} className="card" style={{ padding: 0, overflow: "hidden" }}>
            <div style={{
              height: 120, background: "var(--bg)", display: "flex",
              alignItems: "center", justifyContent: "center", fontSize: 48,
              position: "relative"
            }}>
              {r.image}
              {r.featured && (
                <span className="badge badge-warning" style={{ position: "absolute", top: 8, right: 8 }}>
                  Featured
                </span>
              )}
            </div>
            <div style={{ padding: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                <h3 style={{ fontWeight: 700, fontSize: 16 }}>{r.name}</h3>
                <span style={{ fontSize: 13, fontWeight: 600, color: "var(--warning)" }}>⭐ {r.rating}</span>
              </div>
              <p style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 4 }}>{r.cuisine} • {r.priceRange}</p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
                <span style={{ fontSize: 12, color: "var(--text-light)" }}>🕐 {r.deliveryTime}</span>
                <button className="btn btn-primary btn-sm">Order Now</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}
