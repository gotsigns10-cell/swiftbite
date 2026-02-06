// Dummy accounts for each role category - used for demo/testing
const dummyAccounts = {
  customer: {
    email: "customer@swiftbite.demo",
    password: "Customer123!",
    name: "Demo Customer",
    role: "customer",
    avatar: "DC",
    profile: {
      phone: "+1 (555) 100-2000",
      address: "123 Main Street, Apt 4B, New York, NY 10001",
      favoriteRestaurants: ["Burger Palace", "Pasta House", "Sushi Express"],
      orderHistory: [
        { id: "ORD-1001", restaurant: "Burger Palace", total: 24.99, status: "delivered", date: "2026-02-01" },
        { id: "ORD-1002", restaurant: "Pasta House", total: 32.50, status: "delivered", date: "2026-02-03" },
        { id: "ORD-1003", restaurant: "Sushi Express", total: 45.00, status: "in_transit", date: "2026-02-06" },
      ],
      wallet: 15.75,
    },
  },
  vendor: {
    email: "vendor@swiftbite.demo",
    password: "Vendor123!",
    name: "Demo Vendor",
    role: "vendor",
    avatar: "DV",
    profile: {
      restaurantName: "SwiftBite Demo Kitchen",
      phone: "+1 (555) 200-3000",
      address: "456 Commerce Ave, Brooklyn, NY 11201",
      cuisine: "American Fusion",
      rating: 4.7,
      totalOrders: 1247,
      revenue: 48920.50,
      menu: [
        { id: "M-01", name: "Classic Burger", price: 12.99, category: "Burgers", available: true },
        { id: "M-02", name: "Truffle Fries", price: 8.99, category: "Sides", available: true },
        { id: "M-03", name: "Caesar Salad", price: 10.50, category: "Salads", available: true },
        { id: "M-04", name: "BBQ Ribs", price: 22.99, category: "Mains", available: false },
        { id: "M-05", name: "Chocolate Lava Cake", price: 9.99, category: "Desserts", available: true },
      ],
      activeOrders: [
        { id: "ORD-1003", customer: "Demo Customer", items: 3, total: 45.00, status: "preparing" },
        { id: "ORD-1004", customer: "Jane Smith", items: 2, total: 28.50, status: "ready" },
      ],
    },
  },
  admin: {
    email: "admin@swiftbite.demo",
    password: "Admin123!",
    name: "Super Admin",
    role: "admin",
    avatar: "SA",
    profile: {
      totalUsers: 15420,
      totalVendors: 342,
      totalOrders: 89750,
      platformRevenue: 1245680.00,
      pendingApprovals: 12,
      activeDisputes: 3,
      systemHealth: {
        uptime: "99.97%",
        avgResponseTime: "142ms",
        activeConnections: 2847,
      },
      recentActivity: [
        { type: "vendor_signup", detail: "New vendor 'Taco Fiesta' registered", time: "2 min ago" },
        { type: "dispute", detail: "Order #ORD-8921 dispute opened", time: "15 min ago" },
        { type: "payout", detail: "Vendor payouts processed: $12,450", time: "1 hour ago" },
        { type: "user_report", detail: "User flagged for suspicious activity", time: "2 hours ago" },
      ],
    },
  },
};

export default dummyAccounts;
