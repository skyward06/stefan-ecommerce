import type { PropsWithChildren } from "react";
import { redirect } from "next/navigation";

import AdminDashboardLayout from "components/layouts/vendor-dashboard";
import { getCurrentUser } from "lib/auth";

export default async function Layout({ children }: PropsWithChildren) {
  const user = await getCurrentUser();

  if (!user) {
    return redirect("/login?callbackUrl=/admin/dashboard");
  }

  if (user.role !== "ADMIN") {
    return redirect("/");
  }

  return <AdminDashboardLayout>{children}</AdminDashboardLayout>;
}
