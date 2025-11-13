import Link from "next/link";
import IconButton from "@mui/material/IconButton";
import AccountCircleOutlined from "@mui/icons-material/AccountCircleOutlined";

import { NavDropdown } from "./nav-dropdown";
import { auth } from "lib/auth";

export default async function LoginButton() {
  const session = await auth();

  if (session?.user) {
    return <NavDropdown role={session.user.role} />;
  }

  return (
    <Link href="/login" scroll={false}>
      <IconButton>
        <AccountCircleOutlined className="icon" />
      </IconButton>
    </Link>
  );
}
