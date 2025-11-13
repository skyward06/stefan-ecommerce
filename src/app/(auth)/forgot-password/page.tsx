import { ForgotPasswordPageView } from "pages-sections/sessions/page-view";
import { constructMetadata } from "lib/metadata";

export async function generateMetadata() {
  return constructMetadata({
    title: "Forgot Password",
    canonicalUrlRelative: "/forgot-password"
  });
}

export default function ForgotPassword() {
  return <ForgotPasswordPageView />;
}
