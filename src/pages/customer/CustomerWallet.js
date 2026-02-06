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

const transactions = [
  { id: "TXN-001", type: "credit", desc: "Reward points cashback", amount: 5.00, date: "2026-02-05" },
  { id: "TXN-002", type: "debit", desc: "Order #ORD-1002 payment", amount: -32.50, date: "2026-02-03" },
  { id: "TXN-003", type: "credit", desc: "Promo code: WELCOME10", amount: 10.00, date: "2026-02-01" },
  { id: "TXN-004", type: "credit", desc: "Refund for Order #ORD-0998", amount: 15.75, date: "2026-01-28" },
  { id: "TXN-005", type: "debit", desc: "Order #ORD-1001 payment", amount: -24.99, date: "2026-01-25" },
];

export default function CustomerWallet() {
  const { user } = useAuth();

  return (
    <DashboardLayout navItems={navItems} roleLabel="Customer" roleColor="var(--primary)">
      <div className="page-header">
        <h1>Wallet</h1>
        <p>Manage your balance and view transaction history</p>
      </div>

      <div className="grid-3" style={{ marginBottom: 24 }}>
        <div className="stat-card" style={{ background: "linear-gradient(135deg, var(--primary), var(--primary-dark))", color: "white" }}>
          <div className="stat-label" style={{ color: "rgba(255,255,255,0.8)" }}>Available Balance</div>
          <div className="stat-value" style={{ color: "white" }}>${user?.profile?.wallet?.toFixed(2)}</div>
          <button className="btn btn-sm" style={{ marginTop: 8, background: "rgba(255,255,255,0.2)", color: "white" }}>
            Add Funds
          </button>
        </div>
        <div className="stat-card">
          <div className="stat-label">Rewards Points</div>
          <div className="stat-value" style={{ color: "var(--warning)" }}>245</div>
          <div className="stat-change positive">Earn 1pt per $1 spent</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Promo Credits</div>
          <div className="stat-value" style={{ color: "var(--success)" }}>$10.00</div>
          <div className="stat-change">1 active promo</div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Transaction History</h3>
        </div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Description</th>
                <th>Amount</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(t => (
                <tr key={t.id}>
                  <td style={{ fontWeight: 600, fontSize: 13 }}>{t.id}</td>
                  <td>{t.desc}</td>
                  <td style={{ fontWeight: 600, color: t.amount > 0 ? "var(--success)" : "var(--danger)" }}>
                    {t.amount > 0 ? "+" : ""}{t.amount.toFixed(2)}
                  </td>
                  <td style={{ color: "var(--text-secondary)" }}>{t.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
