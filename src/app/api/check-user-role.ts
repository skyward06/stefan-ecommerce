import { auth } from "lib/auth";

export async function checkIsAdmin() {
  const session = await auth();
  if (!session) return false;

  const hasAccess = session.user.role === "ADMIN";
  return hasAccess ? session.user : false;
}

export async function checkIsSeller() {
  const session = await auth();
  if (!session) return false;

  const hasAccess = session.user.role === "SELLER";
  return hasAccess ? session.user : false;
}

export async function checkIsSellerOrAdmin() {
  const session = await auth();
  if (!session) return false;

  const hasAccess = session.user.role === "SELLER" || session.user.role === "ADMIN";
  return hasAccess ? session.user : false;
}

export async function checkUserLoggedIn() {
  const session = await auth();
  if (!session) return false;

  const hasAccess = session.user.id;
  return hasAccess ? session.user : false;
}
