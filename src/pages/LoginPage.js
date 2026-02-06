import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import dummyAccounts from "../data/dummyAccounts";

const roleConfig = {
  customer: {
    label: "Customer",
    color: "var(--primary)",
    bg: "#FFF5F0",
    icon: "🛒",
    desc: "Order food from your favorite restaurants",
    dashboard: "/customer",
  },
  vendor: {
    label: "Vendor",
    color: "var(--accent)",
    bg: "#F0FFF9",
    icon: "🏪",
    desc: "Manage your restaurant and orders",
    dashboard: "/vendor",
  },
  admin: {
    label: "Super Admin",
    color: "var(--secondary)",
    bg: "#F0F0FF",
    icon: "🛡️",
    desc: "Monitor and manage the entire platform",
    dashboard: "/admin",
  },
};

export default function LoginPage() {
  const [searchParams] = useSearchParams();
  const [selectedRole, setSelectedRole] = useState(searchParams.get("role") || "customer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { login, demoLogin } = useAuth();

  useEffect(() => {
    const role = searchParams.get("role");
    if (role && roleConfig[role]) {
      setSelectedRole(role);
    }
  }, [searchParams]);

  useEffect(() => {
    setEmail("");
    setPassword("");
    setError("");
  }, [selectedRole]);

  const config = roleConfig[selectedRole];

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }
    const result = login(email, password, selectedRole);
    if (result.success) {
      navigate(config.dashboard);
    } else {
      setError(result.error);
    }
  };

  const handleDemo = () => {
    const result = demoLogin(selectedRole);
    if (result.success) {
      navigate(config.dashboard);
    }
  };

  const fillCredentials = () => {
    const account = dummyAccounts[selectedRole];
    setEmail(account.email);
    setPassword(account.password);
    setError("");
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      background: "linear-gradient(135deg, #FFF5F0 0%, #FFF 50%, #F0FFF9 100%)"
    }}>
      {/* Left panel */}
      <div style={{
        flex: 1, display: "flex", flexDirection: "column",
        justifyContent: "center", padding: "48px 64px",
        maxWidth: 520
      }}>
        <Link to="/" style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 48 }}>
          <div style={{
            width: 32, height: 32, borderRadius: "50%", background: "var(--primary)",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "white", fontWeight: 800, fontSize: 16
          }}>S</div>
          <span style={{ fontSize: 20, fontWeight: 800 }}>
            Swift<span style={{ color: "var(--primary)" }}>Bite</span>
          </span>
        </Link>

        <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8 }}>Welcome Back</h1>
        <p style={{ color: "var(--text-secondary)", marginBottom: 32 }}>
          Choose your role and sign in to continue
        </p>

        {/* Role selector */}
        <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
          {Object.entries(roleConfig).map(([key, cfg]) => (
            <button
              key={key}
              onClick={() => setSelectedRole(key)}
              style={{
                flex: 1, padding: "12px 8px", borderRadius: "var(--radius-sm)",
                border: selectedRole === key ? `2px solid ${cfg.color}` : "2px solid var(--border)",
                background: selectedRole === key ? cfg.bg : "white",
                textAlign: "center", transition: "all 0.2s"
              }}
            >
              <div style={{ fontSize: 24 }}>{cfg.icon}</div>
              <div style={{
                fontSize: 13, fontWeight: 600, marginTop: 4,
                color: selectedRole === key ? cfg.color : "var(--text-secondary)"
              }}>{cfg.label}</div>
            </button>
          ))}
        </div>

        {/* Selected role info */}
        <div style={{
          padding: "12px 16px", borderRadius: "var(--radius-sm)",
          background: config.bg, marginBottom: 24,
          borderLeft: `4px solid ${config.color}`
        }}>
          <p style={{ fontSize: 14, color: "var(--text-secondary)" }}>
            {config.icon} {config.desc}
          </p>
        </div>

        {/* Login form */}
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              className="form-input"
              type="email"
              placeholder={`Enter your ${config.label.toLowerCase()} email`}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <div style={{ position: "relative" }}>
              <input
                className="form-input"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)",
                  fontSize: 13, color: "var(--text-secondary)"
                }}
              >{showPassword ? "Hide" : "Show"}</button>
            </div>
          </div>

          {error && (
            <div style={{
              padding: "10px 14px", borderRadius: "var(--radius-sm)",
              background: "#FEE2E2", color: "#991B1B", fontSize: 14,
              marginBottom: 16
            }}>
              {error}
            </div>
          )}

          <button
            type="submit"
            className="btn btn-lg w-full"
            style={{ background: config.color, color: "white", marginBottom: 12 }}
          >
            Sign in as {config.label}
          </button>
        </form>

        <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "8px 0" }}>
          <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
          <span style={{ fontSize: 13, color: "var(--text-light)" }}>or</span>
          <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
        </div>

        <button
          onClick={handleDemo}
          className="btn btn-outline btn-lg w-full"
          style={{ marginTop: 8, marginBottom: 8 }}
        >
          Try Demo as {config.label}
        </button>

        <button
          onClick={fillCredentials}
          className="btn btn-ghost w-full"
          style={{ fontSize: 13 }}
        >
          Fill demo credentials
        </button>

        <p style={{ textAlign: "center", fontSize: 13, color: "var(--text-light)", marginTop: 24 }}>
          <Link to="/" style={{ color: "var(--primary)" }}>← Back to Home</Link>
        </p>
      </div>

      {/* Right panel - visual */}
      <div style={{
        flex: 1, display: "flex", alignItems: "center", justifyContent: "center",
        background: "var(--secondary)", position: "relative", overflow: "hidden"
      }}>
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          background: `radial-gradient(circle at 30% 50%, ${config.color}22, transparent 60%)`
        }} />
        <div style={{ textAlign: "center", color: "white", zIndex: 1, padding: 48 }}>
          <div style={{ fontSize: 80, marginBottom: 24 }}>{config.icon}</div>
          <h2 style={{ fontSize: 36, fontWeight: 800, marginBottom: 12 }}>
            {config.label} Portal
          </h2>
          <p style={{ fontSize: 18, opacity: 0.7, maxWidth: 400 }}>
            {selectedRole === "customer" && "Discover amazing restaurants, order effortlessly, and track your delivery in real-time."}
            {selectedRole === "vendor" && "Manage your restaurant, handle orders, track analytics, and grow your business with SwiftBite."}
            {selectedRole === "admin" && "Full platform oversight — manage users, vendors, disputes, payouts, and system health."}
          </p>
          <div style={{
            marginTop: 32, padding: "16px 24px", borderRadius: "var(--radius)",
            background: "rgba(255,255,255,0.1)", backdropFilter: "blur(10px)",
            display: "inline-block"
          }}>
            <p style={{ fontSize: 13, opacity: 0.7, marginBottom: 4 }}>Demo Credentials</p>
            <p style={{ fontSize: 14, fontWeight: 600 }}>
              {dummyAccounts[selectedRole].email}
            </p>
            <p style={{ fontSize: 14, fontWeight: 600 }}>
              {dummyAccounts[selectedRole].password}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
