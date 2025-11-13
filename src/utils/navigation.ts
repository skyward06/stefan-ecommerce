export const navigation = [
  { id: 1, title: "Home", url: "/" },
  { id: 2, title: "Products", url: "/products" },
  { id: 3, title: "Shops", url: "/shops" },
  {
    id: 5,
    title: "User Account",
    child: [
      { id: 51, title: "Orders", url: "/dashboard/orders" },
      { id: 52, title: "Profile", url: "/dashboard/profile" },
      { id: 53, title: "Addresses", url: "/dashboard/address" }
    ]
  },
  {
    id: 7,
    title: "Admin",
    child: [
      { id: 71, title: "Dashboard", url: "/admin/dashboard" },
      { id: 72, title: "Products", url: "/admin/products" }
    ]
  }
];
