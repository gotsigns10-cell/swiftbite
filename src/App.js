import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/shared/ProtectedRoute";

// Pages
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";

// Customer pages
import CustomerDashboard from "./pages/customer/CustomerDashboard";
import CustomerRestaurants from "./pages/customer/CustomerRestaurants";
import CustomerOrders from "./pages/customer/CustomerOrders";
import CustomerFavorites from "./pages/customer/CustomerFavorites";
import CustomerWallet from "./pages/customer/CustomerWallet";
import CustomerProfile from "./pages/customer/CustomerProfile";

// Vendor pages
import VendorDashboard from "./pages/vendor/VendorDashboard";
import VendorOrders from "./pages/vendor/VendorOrders";
import VendorMenu from "./pages/vendor/VendorMenu";
import VendorAnalytics from "./pages/vendor/VendorAnalytics";
import VendorReviews from "./pages/vendor/VendorReviews";
import VendorSettings from "./pages/vendor/VendorSettings";

// Admin pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminVendors from "./pages/admin/AdminVendors";
import AdminOrders from "./pages/admin/AdminOrders";
import AdminAnalytics from "./pages/admin/AdminAnalytics";
import AdminDisputes from "./pages/admin/AdminDisputes";
import AdminSettings from "./pages/admin/AdminSettings";

import "./styles/index.css";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />

          {/* Customer routes */}
          <Route path="/customer" element={<ProtectedRoute allowedRole="customer"><CustomerDashboard /></ProtectedRoute>} />
          <Route path="/customer/restaurants" element={<ProtectedRoute allowedRole="customer"><CustomerRestaurants /></ProtectedRoute>} />
          <Route path="/customer/orders" element={<ProtectedRoute allowedRole="customer"><CustomerOrders /></ProtectedRoute>} />
          <Route path="/customer/favorites" element={<ProtectedRoute allowedRole="customer"><CustomerFavorites /></ProtectedRoute>} />
          <Route path="/customer/wallet" element={<ProtectedRoute allowedRole="customer"><CustomerWallet /></ProtectedRoute>} />
          <Route path="/customer/profile" element={<ProtectedRoute allowedRole="customer"><CustomerProfile /></ProtectedRoute>} />

          {/* Vendor routes */}
          <Route path="/vendor" element={<ProtectedRoute allowedRole="vendor"><VendorDashboard /></ProtectedRoute>} />
          <Route path="/vendor/orders" element={<ProtectedRoute allowedRole="vendor"><VendorOrders /></ProtectedRoute>} />
          <Route path="/vendor/menu" element={<ProtectedRoute allowedRole="vendor"><VendorMenu /></ProtectedRoute>} />
          <Route path="/vendor/analytics" element={<ProtectedRoute allowedRole="vendor"><VendorAnalytics /></ProtectedRoute>} />
          <Route path="/vendor/reviews" element={<ProtectedRoute allowedRole="vendor"><VendorReviews /></ProtectedRoute>} />
          <Route path="/vendor/settings" element={<ProtectedRoute allowedRole="vendor"><VendorSettings /></ProtectedRoute>} />

          {/* Admin routes */}
          <Route path="/admin" element={<ProtectedRoute allowedRole="admin"><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/users" element={<ProtectedRoute allowedRole="admin"><AdminUsers /></ProtectedRoute>} />
          <Route path="/admin/vendors" element={<ProtectedRoute allowedRole="admin"><AdminVendors /></ProtectedRoute>} />
          <Route path="/admin/orders" element={<ProtectedRoute allowedRole="admin"><AdminOrders /></ProtectedRoute>} />
          <Route path="/admin/analytics" element={<ProtectedRoute allowedRole="admin"><AdminAnalytics /></ProtectedRoute>} />
          <Route path="/admin/disputes" element={<ProtectedRoute allowedRole="admin"><AdminDisputes /></ProtectedRoute>} />
          <Route path="/admin/settings" element={<ProtectedRoute allowedRole="admin"><AdminSettings /></ProtectedRoute>} />

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
