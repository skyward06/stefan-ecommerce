"use client";

import type { PropsWithChildren } from "react";
import DrawerProvider from "./drawer-context";

export default function Layout({ children }: PropsWithChildren) {
  return <DrawerProvider>{children}</DrawerProvider>;
}
