import prisma from "lib/prisma";
import stripe from "lib/stripe";
import { APIError, handleAPIError } from "lib/errors";
import { checkIsSellerOrAdmin } from "app/api/check-user-role";

function generateRedirectUrl(url: string, params?: string) {
  if (params) {
    return new URL(`/vendor/payment-settings?${params}`, url);
  }

  return new URL("/vendor/payment-settings", url);
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const code = searchParams.get("code");
  const state = searchParams.get("state");

  if (!code) {
    return Response.redirect(generateRedirectUrl(req.url, "error=invalid_code"));
  }

  if (!state) {
    return Response.redirect(generateRedirectUrl(req.url, "error=invalid_state"));
  }

  const userId = Buffer.from(state, "base64").toString("utf-8");

  let stripeUserId: string | undefined;

  // GET STRIPE USER ID
  try {
    const token = await stripe.oauth.token({
      code,
      grant_type: "authorization_code"
    });

    stripeUserId = token.stripe_user_id;
  } catch (error) {
    console.error((error as Error).message);
    return Response.redirect(generateRedirectUrl(req.url, "stripe_error"));
  }

  if (!stripeUserId) {
    return Response.redirect(
      generateRedirectUrl(req.url, "error=invalid_stripe_user_id")
    );
  }

  let userEmail = "";

  // UPDATE SHOP WITH STRIPE ACCOUNT ID
  try {
    const shop = await prisma.shop.update({
      where: { userId },
      data: { stripeUserId },
      select: { user: { select: { email: true } } }
    });

    userEmail = shop.user.email;
  } catch (error) {
    return Response.redirect(generateRedirectUrl(req.url, "error=invalid_shop"));
  }

  // UPDATE STRIPE ACCOUNT WITH USER ID
  try {
    await stripe.accounts.update(stripeUserId, {
      metadata: {
        userId,
        email: userEmail
      }
    });
  } catch (error) {
    return Response.redirect(generateRedirectUrl(req.url, "error=stripe_error"));
  }

  return Response.redirect(generateRedirectUrl(req.url));
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  const accountId = searchParams.get("accountId");

  if (!accountId) {
    throw new APIError("Invalid account ID", 400);
  }

  const user = await checkIsSellerOrAdmin();

  if (!user) {
    throw new APIError("Unauthorized Access!", 401);
  }

  try {
    await stripe.accounts.del(accountId);
    await prisma.shop.update({
      where: { userId: user.id },
      data: { stripeUserId: null }
    });

    return Response.json({ message: "Stripe account deleted successfully" });
  } catch (error) {
    return handleAPIError(error);
  }
}
