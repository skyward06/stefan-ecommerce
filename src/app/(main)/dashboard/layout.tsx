import type { PropsWithChildren } from "react";
import { UserDashboardLayout } from "components/layouts/user-dashboard";

export default function Layout({ children }: PropsWithChildren) {
  return <UserDashboardLayout>{children}</UserDashboardLayout>;
}
