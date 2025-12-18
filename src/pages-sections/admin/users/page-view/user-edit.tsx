import Typography from "@mui/material/Typography";

import { getUser } from "services/users";
import UserForm from "../components/user-form";
import User from "models/User.model";

export async function EditUserPageView({ id }: { id: string }) {
  const [user] = await Promise.all([getUser(id)]);

  if (!user) {
    return <div>User not found</div>;
  }

  return (
    <div className="pt-2 pb-2">
      <Typography variant="h3" mb={2}>
        Edit User
      </Typography>

      <UserForm user={user as User} />
    </div>
  );
}
