import NextAuth from "next-auth";
import authConfig from "lib/auth/auth.config";
import { rateLimiter } from "lib/rateLimiter";

const { auth } = NextAuth(authConfig);

const PROTECTED_ROUTES = ["/order-confirmation", "/checkout"];

const AUTH_ROUTES = ["/login", "/register", "/forget-password", "/register-seller"];

export default auth(async (req) => {
  const isLoggedIn = !!req.auth;
  const { pathname } = req.nextUrl;

  // RATE LIMITING FOR API ROUTES
  if (pathname.startsWith("/api")) {
    return rateLimiter(req);
  }

  const isProtectedRoute =
    pathname.startsWith("/admin") ||
    pathname.startsWith("/vendor") ||
    pathname.startsWith("/dashboard") ||
    PROTECTED_ROUTES.includes(pathname);

  const redirectLogin = `/login?callbackUrl=${encodeURIComponent(pathname)}`;

  // PROTECTED ROUTES HIDDEN WHEN USER NOT LOGGED IN
  if (!isLoggedIn && isProtectedRoute) {
    return Response.redirect(new URL(redirectLogin, req.nextUrl));
  }

  // LOGIN & REGISTER PAGE HIDDEN WHEN USER LOGGED IN
  if (isLoggedIn && AUTH_ROUTES.includes(pathname)) {
    return Response.redirect(new URL("/", req.nextUrl));
  }
});

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)"
  ]
};
