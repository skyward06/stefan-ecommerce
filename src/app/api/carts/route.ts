import crypto from "node:crypto";
import { cookies } from "next/headers";
import prisma from "lib/prisma";
import { APIError, handleAPIError } from "lib/errors";
import { isObjectId, sanitizeInput } from "lib/validators";
import { checkUserLoggedIn } from "../check-user-role";
import { cartValidationSchema } from "./schema";
import { CartPayload } from "./types";

export async function POST(req: Request) {
  try {
    const cookiesStore = await cookies();
    let sessionId = cookiesStore.get("sessionId")?.value;

    // GENERATE SESSION ID IF IT DOESN'T EXIST
    if (!sessionId) {
      sessionId = crypto.randomBytes(16).toString("hex");
      cookiesStore.set("sessionId", sessionId, {
        secure: true,
        httpOnly: true,
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 // 7 days
      });
    }

    const user = await checkUserLoggedIn();
    const body: CartPayload = await req.json();

    const validation = cartValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    const { productId, quantity, price, variantId } = validation.data;

    if (productId && !isObjectId(productId)) {
      throw new APIError("Product ID must be a valid MongoDB ObjectId");
    }

    if (variantId) {
      if (!isObjectId(variantId)) {
        throw new APIError("Variant ID must be a valid MongoDB ObjectId");
      }

      const variantExists = await prisma.productVariant.findUnique({
        where: { id: variantId },
        select: { id: true }
      });

      if (!variantExists) {
        throw new APIError("Variant doesn't exists", 404);
      }
    }

    // VERIFY PRODUCT AND PRICE
    const product = await prisma.product.findUnique({
      where: { id: productId },
      include: { variants: variantId ? { where: { id: variantId } } : false }
    });

    if (!product) {
      throw new APIError("Product not found", 404);
    }

    const variant = variantId ? product.variants[0] : null;

    // VERIFY PRODUCT QUANTITY
    const availableQuantity = variant ? variant.quantity : product.quantity || 0;
    if (availableQuantity < quantity) {
      throw new APIError("Insufficient stock");
    }

    // VERIFY PRODUCT PRICE
    const actualPrice = variant ? variant.price : product.salePrice || product.price;
    if (actualPrice !== price) {
      throw new APIError("Invalid product price");
    }

    // FIND CART OR CREATE NEW CART IF IT DOESN'T EXIST
    let cart = await prisma.cart.findFirst({
      where: user ? { userId: user.id } : { sessionId },
      include: { items: true }
    });

    if (!cart) {
      cart = await prisma.cart.create({
        include: { items: true },
        data: {
          sessionId,
          userId: user ? user.id : null,
          items: {
            create: {
              price,
              quantity,
              productId: productId!,
              variantId: variantId!
            }
          }
        }
      });

      return Response.json({ message: "Cart created successfully" }, { status: 201 });
    }

    // FIND EXISTING ITEM
    const existingItem = cart.items.find((item) =>
      variantId ? item.variantId === variantId : item.productId === productId
    );

    // CALCULATE NEW QUANTITY
    const newQuantity = existingItem ? existingItem.quantity + quantity : quantity;

    if (newQuantity > availableQuantity) {
      throw new APIError("Insufficient stock");
    }

    // UPDATE CART ITEM OR CREATE NEW ITEM
    await prisma.$transaction(async (tx) => {
      if (existingItem) {
        await tx.cartItem.update({
          where: { id: existingItem.id },
          data: { quantity: newQuantity }
        });
      } else {
        await tx.cartItem.create({
          data: {
            price,
            quantity,
            cartId: cart.id,
            productId: productId!,
            variantId: variantId!
          }
        });
      }
    });

    return Response.json({ message: "Cart updated successfully" });
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function GET(_: Request) {
  try {
    const user = await checkUserLoggedIn();

    const cookiesStore = await cookies();
    const sessionId = cookiesStore.get("sessionId")?.value;

    const cart = await prisma.cart.findFirst({
      where: user ? { userId: user.id } : { sessionId },
      include: { items: true }
    });

    if (!cart) {
      throw new APIError("Cart not found", 404);
    }

    return Response.json(cart);
  } catch (error) {
    return handleAPIError(error);
  }
}
