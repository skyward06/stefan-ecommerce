import { TreeItems } from "./types";

export const initialItems: TreeItems = [
  {
    id: "Home",
    name: "Home",
    url: "/",
    children: []
  },
  {
    id: "Collections",
    name: "Collections",
    url: "/collections",
    children: [
      { id: "Spring", name: "Spring", url: "/spring", children: [] },
      { id: "Summer", name: "Summer", url: "/summer", children: [] },
      { id: "Fall", name: "Fall", url: "/fall", children: [] },
      { id: "Winter", name: "Winter", url: "/winter", children: [] }
    ]
  },
  {
    id: "About Us",
    name: "About Us",
    url: "/about-us",
    children: []
  },
  {
    id: "My Account",
    name: "My Account",
    url: "/my-account",
    children: [
      { id: "Addresses", name: "Addresses", url: "/addresses", children: [] },
      { id: "Order History", name: "Order History", url: "/order-history", children: [] }
    ]
  }
];
