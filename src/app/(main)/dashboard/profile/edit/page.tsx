import { notFound, redirect } from "next/navigation";

import { ProfileEditPageView } from "pages-sections/user-dashboard/profile/page-view";
import { getCurrentUser } from "lib/auth";
import { constructMetadata } from "lib/metadata";
import { getUser } from "services/users";
import User from "models/User.model";

export async function generateMetadata() {
  return constructMetadata({
    title: "Edit Profile",
    canonicalUrlRelative: "/dashboard/profile/edit"
  });
}

export default async function ProfileEdit() {
  const currentUser = await getCurrentUser();
  if (!currentUser?.id) {
    redirect("/login?callbackUrl=/dashboard/profile/edit");
  }

  const user = await getUser(currentUser.id);
  if (!user) {
    notFound();
  }

  return <ProfileEditPageView user={user as User} />;
}
