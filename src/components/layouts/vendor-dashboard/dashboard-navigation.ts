import duotone from "icons/duotone";

export const navigation = {
  admin: [
    { type: "label", label: "Admin" },
    {
      name: "Dashboard",
      icon: duotone.Dashboard,
      path: "/admin/dashboard"
    },
    {
      name: "Products",
      icon: duotone.Products,
      children: [
        { name: "Product List", path: "/admin/products" },
        { name: "Create Product", path: "/admin/products/create" },
        { name: "Attributes", path: "/admin/attributes" },
        { name: "Create Attributes", path: "/admin/attributes/create" },
        { name: "Collection", path: "/admin/products/collection" },
        { name: "Create Collection", path: "/admin/products/collection/create" }
      ]
    },
    {
      name: "Categories",
      icon: duotone.Accounts,
      children: [
        { name: "Category List", path: "/admin/categories" },
        { name: "Create Category", path: "/admin/categories/create" },
        { name: "Collections", path: "/admin/categories/collections" },
        { name: "Create Collection", path: "/admin/categories/collections/create" }
      ]
    },
    {
      name: "Brands",
      icon: duotone.Apps,
      children: [
        { name: "Brand List", path: "/admin/brands" },
        { name: "Create Brand", path: "/admin/brands/create" }
      ]
    },
    {
      name: "Orders",
      icon: duotone.Order,
      children: [{ name: "Order List", path: "/admin/orders" }]
    },
    {
      name: "Manufacturers",
      icon: duotone.Apps,
      children: [
        { name: "Manufacturer List", path: "/admin/manufacturers" },
        { name: "Create Manufacturer", path: "/admin/manufacturers/create" }
      ]
    },
    {
      name: "Users",
      icon: duotone.Customers,
      children: [
        { name: "User List", path: "/admin/users" },
        { name: "Create User", path: "/admin/users/create" }
      ]
    },

    {
      name: "Services",
      icon: duotone.TodoList,
      children: [
        { name: "Service List", path: "/admin/services" },
        { name: "Create Service", path: "/admin/services/create" }
      ]
    },
    {
      name: "Pages",
      icon: duotone.Apps,
      children: [
        { name: "Page List", path: "/admin/pages" },
        { name: "Create Page", path: "/admin/pages/create" }
      ]
    },
    {
      name: "Shipping",
      icon: duotone.Apps,
      children: [
        { name: "Countries", path: "/admin/shipping/countries" },
        { name: "States", path: "/admin/shipping/states" },
        { name: "Cities", path: "/admin/shipping/cities" },
        { name: "Shipping Zones", path: "/admin/shipping/zones" },
        { name: "Shipping Methods", path: "/admin/shipping/methods" },
        { name: "Shipping Rates", path: "/admin/shipping/rates" }
      ]
    },
    {
      name: "Settings",
      icon: duotone.AccountSetting,
      children: [
        { name: "Account Settings", path: "/admin/account-settings" },
        { name: "Change Password", path: "/admin/change-password" }
      ]
    },
    {
      name: "Site Settings",
      icon: duotone.SiteSetting,
      children: [
        {
          name: "Market 1",
          children: [
            { name: "Hero", path: "/admin/site-settings/hero" },
            { name: "Offers", path: "/admin/site-settings/offers" }
          ]
        },
        {
          name: "Gadget 1",
          children: [
            { name: "Hero Banners", path: "/admin/site-settings/hero-banners" },
            { name: "Widget Banners", path: "/admin/site-settings/widget-banners" },
            { name: "Bottom Banner", path: "/admin/site-settings/bottom-banner" }
          ]
        },

        { name: "General", path: "/admin/site-settings/general" },
        { name: "SEO", path: "/admin/site-settings/seo" },
        { name: "Topbar", path: "/admin/site-settings/topbar" },
        { name: "Header Navigation", path: "/admin/site-settings/navigation" },

        { name: "Footer", path: "/admin/site-settings/footer" },
        { name: "Social Links", path: "/admin/site-settings/social-links" }
      ]
    }
  ]
};
