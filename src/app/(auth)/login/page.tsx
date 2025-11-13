import { constructMetadata } from "lib/metadata";
import { LoginPageView } from "pages-sections/sessions/page-view";

export async function generateMetadata() {
  return constructMetadata({
    title: "Login",
    canonicalUrlRelative: "/login"
  });
}

export default function Login() {
  return <LoginPageView />;
}
