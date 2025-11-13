import { redirect } from "next/navigation";
import { auth } from "lib/auth";

export async function getCurrentUser() {
  const session = await auth();

  if (!session || !session.user) {
    return redirect("/login");
  }

  return session.user;
}
