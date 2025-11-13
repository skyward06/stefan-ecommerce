import { Fragment } from "react";
import Person from "@mui/icons-material/Person";

import ProfileEditForm from "../profile-edit-form";
import DashboardHeader from "../../dashboard-header";
import User from "models/User.model";

export default function ProfileEditPageView({ user }: { user: User }) {
  return (
    <Fragment>
      <DashboardHeader
        Icon={Person}
        buttonText="Back"
        title="Edit Profile"
        href="/dashboard/profile"
      />
      <ProfileEditForm user={user} />
    </Fragment>
  );
}
