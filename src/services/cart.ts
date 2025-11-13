import { cache } from "react";
import { auth } from "lib/auth";
import prisma from "lib/prisma";

async function getCartQueryParams() {
  const session = await auth();
  const cookieStore = await (await import("next/headers")).cookies();
  const sessionId = cookieStore.get("sessionId")?.value;

  let where = null;

  if (session?.user?.id) {
    where = {
      userId: session.user.id
    };
  } else if (sessionId) {
    where = {
      sessionId
    };
  }

  return { sessionId, session, where };
}

export const getCartLength = async () => {
  const { where } = await getCartQueryParams();
  if (!where) return 0;

  const cartItemsCount = await prisma.cartItem.count({
    where: { cart: where }
  });

  return cartItemsCount;
};

interface CartItem {
  id: string;
  price: number;
  quantity: number;
  variant?: string;
  productId: string;
  variantId: string | null;
  product: {
    name: string;
    slug: string;
    images: string[];
  };
}

interface CartResponse {
  items: CartItem[];
  totalItems: number;
}

export const getCart = cache(async () => {
  const response: CartResponse = {
    items: [],
    totalItems: 0
  };

  const { where } = await getCartQueryParams();
  if (!where) return response;

  const cart = await prisma.cart.findFirst({
    where,
    select: {
      items: {
        select: {
          id: true,
          price: true,
          quantity: true,
          productId: true,
          variantId: true,
          product: {
            select: {
              slug: true,
              name: true,
              images: true
            }
          },
          variant: {
            select: {
              name: true
            }
          }
        }
      }
    }
  });

  if (!cart?.items.length) return response;

  const items = cart.items.map((item) => ({
    ...item,
    variant: item.variant?.name
  }));

  response.items = items;
  response.totalItems = items.length;
  return response;
});
