import { use } from "react";
import { DrawerContext } from "app/@modal/(.)cart/drawer-context";

export default function useDrawer() {
  const context = use(DrawerContext);

  if (!context) {
    throw new Error("useDrawer must be used within a DrawerProvider");
  }

  return context;
}
