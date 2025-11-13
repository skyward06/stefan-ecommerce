import { UserCreatePageView } from "pages-sections/admin/users/page-view";
import { constructMetadata } from "lib/metadata";

export async function generateMetadata() {
  return constructMetadata({
    title: "Create User",
    canonicalUrlRelative: "/admin/users/create"
  });
}

export default function UserCreate() {
  return <UserCreatePageView />;
}
