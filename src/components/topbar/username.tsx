import Link from "next/link";
import { auth } from "lib/auth";

export default async function Username() {
  const data = await auth();

  if (data?.user) {
    return <Link href="/dashboard/profile">Hi!, {data.user.name}</Link>;
  }

  return <Link href="/register">Register</Link>;
}
