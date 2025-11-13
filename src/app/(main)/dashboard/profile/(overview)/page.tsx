import { notFound, redirect } from "next/navigation";

import { ProfilePageView } from "pages-sections/user-dashboard/profile/page-view";
import { getCurrentUser } from "lib/auth";
import { constructMetadata } from "lib/metadata";
import { getUser, getUserOrderHistory } from "services/users";
import User from "models/User.model";

export async function generateMetadata() {
  return constructMetadata({
    title: "Profile",
    canonicalUrlRelative: "/dashboard/profile"
  });
}

export default async function Profile() {
  const currentUser = await getCurrentUser();
  if (!currentUser?.id) {
    redirect("/login?callbackUrl=/dashboard/profile");
  }

  const [user, [total, cancelled, awaiting]] = await Promise.all([
    getUser(currentUser.id),
    getUserOrderHistory(currentUser.id)
  ]);

  if (!user) {
    notFound();
  }

  return <ProfilePageView user={user as User} orders={{ total, cancelled, awaiting }} />;
}
