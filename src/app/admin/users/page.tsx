import { UsersPageView } from "pages-sections/admin/users/page-view";
import { constructMetadata } from "lib/metadata";
import { getCurrentUser } from "lib/auth";
import { getUsers, getUsersCount } from "services/users";

export async function generateMetadata() {
  return constructMetadata({
    title: "Users",
    canonicalUrlRelative: "/admin/users"
  });
}

interface Props {
  searchParams: Promise<{ page: string; query: string }>;
}

export default async function Users({ searchParams }: Props) {
  const { page, query } = await searchParams;
  const currentUser = await getCurrentUser();

  const usersPerPage = 10;
  const pageNumber = Number(page) || 1;

  const [users, usersCount] = await Promise.all([
    getUsers({
      query,
      page: pageNumber,
      take: usersPerPage,
      currentUserId: currentUser?.id
    }),
    getUsersCount(query, currentUser?.id)
  ]);

  return (
    <UsersPageView users={users} totalPages={Math.ceil(usersCount / usersPerPage)} />
  );
}
