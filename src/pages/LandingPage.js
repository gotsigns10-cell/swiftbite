import React from "react";
import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div className="page-wrapper" style={{ background: "white" }}>
      {/* Navbar */}
      <nav style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "16px 48px", borderBottom: "1px solid var(--border)",
        position: "sticky", top: 0, background: "white", zIndex: 50
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <div style={{
            width: 36, height: 36, borderRadius: "50%", background: "var(--primary)",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "white", fontWeight: 800, fontSize: 18
          }}>S</div>
          <span style={{ fontSize: 22, fontWeight: 800 }}>
            Swift<span style={{ color: "var(--primary)" }}>Bite</span>
          </span>
        </div>
        <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
          <a href="#features" className="btn-ghost" style={{ color: "var(--text-secondary)" }}>Features</a>
          <a href="#how-it-works" className="btn-ghost" style={{ color: "var(--text-secondary)" }}>How It Works</a>
          <a href="#roles" className="btn-ghost" style={{ color: "var(--text-secondary)" }}>For Everyone</a>
          <Link to="/login" className="btn btn-outline">Sign In</Link>
          <Link to="/login" className="btn btn-primary">Get Started</Link>
        </div>
      </nav>

      {/* Hero */}
      <section style={{
        padding: "80px 48px", textAlign: "center",
        background: "linear-gradient(135deg, #FFF5F0 0%, #FFF 50%, #F0FFF9 100%)"
      }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <div className="badge badge-info" style={{ marginBottom: 16 }}>
            Now serving your neighborhood
          </div>
          <h1 style={{ fontSize: 56, fontWeight: 800, lineHeight: 1.1, marginBottom: 20 }}>
            Delicious Food,<br />
            <span style={{ color: "var(--primary)" }}>Delivered Fast</span>
          </h1>
          <p style={{ fontSize: 20, color: "var(--text-secondary)", marginBottom: 40, maxWidth: 600, margin: "0 auto 40px" }}>
            Order from your favorite local restaurants and get meals delivered to your door in minutes. Join thousands of happy customers.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
            <Link to="/login" className="btn btn-primary btn-lg" style={{ fontSize: 18 }}>
              Order Now
            </Link>
            <Link to="/login?role=vendor" className="btn btn-outline btn-lg" style={{ fontSize: 18 }}>
              Partner With Us
            </Link>
          </div>
          <div style={{ display: "flex", gap: 40, justifyContent: "center", marginTop: 48 }}>
            {[
              { value: "15K+", label: "Active Users" },
              { value: "340+", label: "Restaurant Partners" },
              { value: "89K+", label: "Orders Delivered" },
              { value: "4.8", label: "App Rating" },
            ].map((s, i) => (
              <div key={i}>
                <div style={{ fontSize: 32, fontWeight: 800, color: "var(--primary)" }}>{s.value}</div>
                <div style={{ fontSize: 14, color: "var(--text-secondary)" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" style={{ padding: "80px 48px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <h2 style={{ fontSize: 36, fontWeight: 800, textAlign: "center", marginBottom: 12 }}>
            Why Choose SwiftBite?
          </h2>
          <p style={{ textAlign: "center", color: "var(--text-secondary)", marginBottom: 48, fontSize: 18 }}>
            Everything you need for the perfect food delivery experience
          </p>
          <div className="grid-3">
            {[
              { icon: "🚀", title: "Lightning Fast", desc: "Average delivery time under 30 minutes. We optimize routes in real-time." },
              { icon: "🍕", title: "340+ Restaurants", desc: "From local gems to popular chains, find exactly what you're craving." },
              { icon: "📱", title: "Real-Time Tracking", desc: "Watch your order from kitchen to doorstep with live GPS tracking." },
              { icon: "💳", title: "Secure Payments", desc: "Multiple payment options with bank-grade encryption and security." },
              { icon: "⭐", title: "Verified Reviews", desc: "Honest ratings from real customers to help you pick the best." },
              { icon: "🎁", title: "Rewards Program", desc: "Earn points on every order and redeem for free meals and discounts." },
            ].map((f, i) => (
              <div key={i} className="card" style={{ textAlign: "center", padding: 32 }}>
                <div style={{ fontSize: 40, marginBottom: 16 }}>{f.icon}</div>
                <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>{f.title}</h3>
                <p style={{ color: "var(--text-secondary)", fontSize: 14 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" style={{ padding: "80px 48px", background: "var(--bg)" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <h2 style={{ fontSize: 36, fontWeight: 800, textAlign: "center", marginBottom: 48 }}>
            How It Works
          </h2>
          <div style={{ display: "flex", gap: 40 }}>
            {[
              { step: "1", title: "Browse & Choose", desc: "Explore restaurants and menus near you. Filter by cuisine, rating, or delivery time." },
              { step: "2", title: "Place Your Order", desc: "Customize your meal, add to cart, and checkout securely in seconds." },
              { step: "3", title: "Track & Enjoy", desc: "Follow your delivery in real-time and enjoy your meal at your doorstep." },
            ].map((s, i) => (
              <div key={i} style={{ flex: 1, textAlign: "center" }}>
                <div style={{
                  width: 60, height: 60, borderRadius: "50%", background: "var(--primary)",
                  color: "white", display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 24, fontWeight: 800, margin: "0 auto 16px"
                }}>{s.step}</div>
                <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>{s.title}</h3>
                <p style={{ color: "var(--text-secondary)", fontSize: 14 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roles section */}
      <section id="roles" style={{ padding: "80px 48px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <h2 style={{ fontSize: 36, fontWeight: 800, textAlign: "center", marginBottom: 12 }}>
            Built for Everyone
          </h2>
          <p style={{ textAlign: "center", color: "var(--text-secondary)", marginBottom: 48, fontSize: 18 }}>
            Whether you're ordering, selling, or managing — SwiftBite has you covered
          </p>
          <div className="grid-3">
            <div className="card" style={{ padding: 32, borderTop: "4px solid var(--primary)" }}>
              <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>For Customers</h3>
              <p style={{ color: "var(--text-secondary)", fontSize: 14, marginBottom: 20 }}>
                Browse restaurants, order your favorite meals, track deliveries, and earn rewards.
              </p>
              <Link to="/login?role=customer" className="btn btn-primary w-full">Sign In as Customer</Link>
            </div>
            <div className="card" style={{ padding: 32, borderTop: "4px solid var(--accent)" }}>
              <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>For Vendors</h3>
              <p style={{ color: "var(--text-secondary)", fontSize: 14, marginBottom: 20 }}>
                List your restaurant, manage orders, track revenue, and grow your business.
              </p>
              <Link to="/login?role=vendor" className="btn btn-success w-full">Sign In as Vendor</Link>
            </div>
            <div className="card" style={{ padding: 32, borderTop: "4px solid var(--secondary)" }}>
              <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>For Admins</h3>
              <p style={{ color: "var(--text-secondary)", fontSize: 14, marginBottom: 20 }}>
                Monitor the entire platform, approve vendors, resolve disputes, and view analytics.
              </p>
              <Link to="/login?role=admin" className="btn btn-secondary w-full">Sign In as Admin</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        padding: "40px 48px", background: "var(--secondary)", color: "white", textAlign: "center"
      }}>
        <div style={{ fontSize: 20, fontWeight: 800, marginBottom: 8 }}>
          Swift<span style={{ color: "var(--primary)" }}>Bite</span>
        </div>
        <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 14 }}>
          &copy; 2026 SwiftBite. All rights reserved. Delivering happiness, one meal at a time.
        </p>
      </footer>
    </div>
  );
}
