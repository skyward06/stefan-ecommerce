import { redirect } from "next/navigation";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import AccountForm from "./components/account-form";

import { getCurrentUser } from "lib/auth";
import { getUser } from "services/users";
import { User } from "./types";

export async function AccountSettingsPageView() {
  const currentUser = await getCurrentUser();
  if (!currentUser?.id) {
    return redirect("/login?callbackUrl=/admin/dashboard/account-settings");
  }

  const user = await getUser(currentUser.id);

  return (
    <div className="pt-2 pb-2">
      <Typography variant="h3" mb={2}>
        Account Setting
      </Typography>

      {user && (
        <Card className="p-2">
          <AccountForm user={user as User} />
        </Card>
      )}
    </div>
  );
}
