import { Fragment } from "react";
import Person from "@mui/icons-material/Person";

import UserInfo from "../user-info";
import UserAnalytics from "../user-analytics";
import DashboardHeader from "../../dashboard-header";
import User from "models/User.model";

interface Props {
  user: User;
  orders: {
    total: number;
    awaiting: number;
    cancelled: number;
  };
}

export default function ProfilePageView({ user, orders }: Props) {
  return (
    <Fragment>
      <DashboardHeader
        Icon={Person}
        title="My Profile"
        buttonText="Edit Profile"
        href="/dashboard/profile/edit"
      />

      <UserAnalytics
        bio={user.bio!}
        orders={orders}
        userImage={user.image!}
        userName={`${user.firstName} ${user.lastName}`}
      />

      <UserInfo user={user} />
    </Fragment>
  );
}
