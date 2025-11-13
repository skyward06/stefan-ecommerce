import { cookies } from "next/headers";
import prisma from "lib/prisma";
import { APIError } from "lib/errors";
import { isObjectId } from "lib/validators";
import { checkUserLoggedIn } from "app/api/check-user-role";
import { cartItemValidationSchema } from "../schema";
import { CartItemPayload } from "../types";

interface GetCartItemArgs {
  id: string;
  sessionId?: string;
  userId?: string | false;
}

// GET CART ITEM BY ID
export async function getCartItem({ id, userId, sessionId }: GetCartItemArgs) {
  const cartItem = await prisma.cartItem.findUnique({
    where: {
      id,
      cart: userId ? { userId } : { sessionId }
    },
    select: {
      quantity: true,
      product: { select: { quantity: true, name: true } },
      variant: { select: { quantity: true, name: true } }
    }
  });

  if (!cartItem) {
    throw new APIError("Cart item doesn't exist", 404);
  }

  return cartItem;
}

// HANDLE COMMON VALIDATION
export async function validateCartItemRequest(id: string, body?: CartItemPayload) {
  const cookiesStore = await cookies();
  const sessionId = cookiesStore.get("sessionId")?.value;
  const user = await checkUserLoggedIn();

  if (!user && !sessionId) {
    throw new APIError("Unauthorized Access", 401);
  }

  if (!isObjectId(id)) {
    throw new APIError("Params ID must be an ObjectId");
  }

  if (body) {
    const validation = cartItemValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }
  }

  return {
    sessionId,
    userId: user ? user.id : undefined
  };
}
