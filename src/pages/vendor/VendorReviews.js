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

const reviews = [
  { id: 1, customer: "Alex M.", rating: 5, text: "Best burger in town! The truffle fries were incredible.", date: "2026-02-05", replied: true },
  { id: 2, customer: "Sarah K.", rating: 4, text: "Great food, delivery was a bit slow but worth the wait.", date: "2026-02-04", replied: true },
  { id: 3, customer: "James T.", rating: 5, text: "The chocolate lava cake is a must-try. Amazing!", date: "2026-02-03", replied: false },
  { id: 4, customer: "Emily R.", rating: 3, text: "Food was good but the order was missing the salad I ordered.", date: "2026-02-02", replied: false },
  { id: 5, customer: "David L.", rating: 5, text: "Consistently excellent quality. My go-to place for dinner.", date: "2026-02-01", replied: true },
];

export default function VendorReviews() {
  const avgRating = (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1);

  return (
    <DashboardLayout navItems={navItems} roleLabel="Vendor" roleColor="var(--accent)">
      <div className="page-header">
        <h1>Customer Reviews</h1>
        <p>See what customers are saying about your restaurant</p>
      </div>

      <div className="grid-4" style={{ marginBottom: 24 }}>
        <div className="stat-card">
          <div className="stat-label">Average Rating</div>
          <div className="stat-value" style={{ color: "var(--warning)" }}>⭐ {avgRating}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Total Reviews</div>
          <div className="stat-value">{reviews.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">5-Star Reviews</div>
          <div className="stat-value" style={{ color: "var(--success)" }}>
            {reviews.filter(r => r.rating === 5).length}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Reply Rate</div>
          <div className="stat-value">
            {Math.round((reviews.filter(r => r.replied).length / reviews.length) * 100)}%
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {reviews.map(review => (
          <div key={review.id} className="card fade-in">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                  <div className="avatar" style={{ width: 36, height: 36, fontSize: 12, background: "var(--bg)", color: "var(--text-primary)" }}>
                    {review.customer.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div>
                    <span style={{ fontWeight: 600, fontSize: 14 }}>{review.customer}</span>
                    <div style={{ color: "var(--warning)", fontSize: 14 }}>
                      {"⭐".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
                    </div>
                  </div>
                </div>
                <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 8 }}>{review.text}</p>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 12, color: "var(--text-light)" }}>{review.date}</div>
                {review.replied ? (
                  <span className="badge badge-success" style={{ marginTop: 4 }}>Replied</span>
                ) : (
                  <button className="btn btn-outline btn-sm" style={{ marginTop: 4 }}>Reply</button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}
