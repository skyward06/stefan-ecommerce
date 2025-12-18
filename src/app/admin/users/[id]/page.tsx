import { constructMetadata } from "lib/metadata";
import { EditUserPageView } from "pages-sections/admin/users/page-view/user-edit";

export async function generateMetadata() {
  return constructMetadata({
    title: "User Details"
  });
}

interface Props {
  params: Promise<{ id: string }>;
}

export default async function UserEdit({ params }: Props) {
  const { id } = await params;

  return <EditUserPageView id={id} />;
}
