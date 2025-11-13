import { constructMetadata } from "lib/metadata";
import { DashboardPageView } from "pages-sections/admin/dashboard/page-view";

export async function generateMetadata() {
  return constructMetadata({
    title: "Dashboard",
    canonicalUrlRelative: "/admin/dashboard"
  });
}

export default function AdminDashboard() {
  return <DashboardPageView />;
}
