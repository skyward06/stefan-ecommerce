import type { PropsWithChildren } from "react";
import Container from "@mui/material/Container";

import { DashboardNavbar } from "./dashboard-navbar";
import { DashboardSidebar } from "./dashboard-sidebar";
import { BodyWrapper } from "./dashboard-body-wrapper";
import { LayoutProvider } from "./dashboard-layout-context";
import { getGeneralSetting } from "services/settings";

export default async function AdminDashboardLayout({ children }: PropsWithChildren) {
  const setting = await getGeneralSetting();

  return (
    <LayoutProvider>
      <DashboardSidebar setting={setting} />

      <BodyWrapper>
        <DashboardNavbar />
        <Container maxWidth="lg">{children}</Container>
      </BodyWrapper>
    </LayoutProvider>
  );
}
