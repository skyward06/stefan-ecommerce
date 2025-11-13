import { RegisterPageView } from "pages-sections/sessions/page-view";
import { constructMetadata } from "lib/metadata";

export async function generateMetadata() {
  return constructMetadata({
    title: "Register",
    canonicalUrlRelative: "/register"
  });
}

export default function Register() {
  return <RegisterPageView />;
}
