import { notFound } from "next/navigation";

import { ResetPasswordPageView } from "pages-sections/sessions/page-view";
import { constructMetadata } from "lib/metadata";
import { getPasswordResetToken } from "services/auth";

export async function generateMetadata() {
  return constructMetadata({
    title: "Reset Password",
    canonicalUrlRelative: "/reset-password"
  });
}

interface Props {
  searchParams: Promise<{ token: string }>;
}

export default async function ResetPassword({ searchParams }: Props) {
  const { token } = await searchParams;
  if (!token) {
    return notFound();
  }

  const passwordReset = await getPasswordResetToken(token);
  if (!passwordReset) {
    return notFound();
  }

  return <ResetPasswordPageView token={token} />;
}
