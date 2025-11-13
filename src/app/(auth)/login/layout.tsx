import type { PropsWithChildren } from "react";

import AuthLayout from "pages-sections/sessions/layout";
import { LoginBottom } from "pages-sections/sessions/components";

export default function Layout({ children }: PropsWithChildren) {
  return <AuthLayout bottomContent={<LoginBottom />}>{children}</AuthLayout>;
}
