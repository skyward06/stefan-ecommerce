import type { PropsWithChildren } from "react";
import { redirect } from "next/navigation";
import { getUsersCount } from "services/users";

export default async function Layout({ children }: PropsWithChildren) {
  const numberOfUsers = await getUsersCount();

  if (numberOfUsers > 0) {
    return redirect("/");
  }

  return <>{children}</>;
}
