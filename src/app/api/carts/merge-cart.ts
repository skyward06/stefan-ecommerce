import prisma from "lib/prisma";

export async function mergeCart(userId: string, sessionId: string) {
  try {
    await prisma.$transaction(async (tx) => {
      const guestCart = await tx.cart.findUnique({
        where: { sessionId },
        include: { items: true }
      });

      if (!guestCart) return;

      let userCart = await tx.cart.findFirst({
        where: { userId },
        include: { items: true }
      });

      if (!userCart) {
        userCart = await tx.cart.update({
          data: { userId },
          include: { items: true },
          where: { id: guestCart.id }
        });

        return userCart;
      }

      for (const guestItem of guestCart.items) {
        const existingItem = userCart.items.find((item) => {
          if (item.variantId) return item.variantId === guestItem.variantId;
          return item.productId === guestItem.productId;
        });

        if (existingItem) {
          await tx.cartItem.update({
            where: { id: existingItem.id },
            data: { quantity: existingItem.quantity + guestItem.quantity }
          });
        } else {
          await tx.cartItem.create({
            data: {
              cartId: userCart.id,
              price: guestItem.price,
              quantity: guestItem.quantity,
              productId: guestItem.productId,
              variantId: guestItem.variantId
            }
          });
        }
      }

      await tx.cart.delete({ where: { sessionId } });
      return userCart;
    });
  } catch (error) {
    console.error("Error merging carts:", error);
    throw error;
  }
}
