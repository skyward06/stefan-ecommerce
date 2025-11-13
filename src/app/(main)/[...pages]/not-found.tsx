import type { Metadata } from "next";
import NotFoundPageView from "pages-sections/not-found";

export const metadata: Metadata = {
  title: "Page Not Found"
};

export default function NotFound() {
  return <NotFoundPageView />;
}
