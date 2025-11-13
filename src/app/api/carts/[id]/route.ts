import { APIError, handleAPIError } from "lib/errors";
import { getCartItem, validateCartItemRequest } from "./functions";
import { deleteCartItem, updateCartItem } from "../services";
import { IDParams } from "app/api/types";
import { CartItemPayload } from "../types";

// INCREMENT CART ITEM QUANTITY
export async function POST(req: Request, { params }: IDParams) {
  try {
    const { id } = await params;

    const body: CartItemPayload = await req.json();
    const { userId, sessionId } = await validateCartItemRequest(id, body);

    const cartItem = await getCartItem({ id, sessionId, userId });

    const newQuantity = cartItem.quantity + body.quantity;
    if (body.quantity < 1) {
      throw new APIError("Quantity must be greater than 0");
    }

    const availableQuantity = cartItem.variant
      ? cartItem.variant.quantity
      : cartItem.product.quantity || 0;

    if (availableQuantity < newQuantity) {
      throw new APIError("Insufficient stock");
    }

    const updatedCartItem = await updateCartItem(id, { quantity: newQuantity });

    return Response.json(updatedCartItem);
  } catch (error) {
    return handleAPIError(error);
  }
}

// DECREMENT CART ITEM QUANTITY
export async function PATCH(req: Request, { params }: IDParams) {
  try {
    const { id } = await params;

    const body: CartItemPayload = await req.json();
    const { userId, sessionId } = await validateCartItemRequest(id, body);

    const cartItem = await getCartItem({ id, sessionId, userId });

    const newQuantity = cartItem.quantity - body.quantity;
    if (newQuantity < 1) {
      throw new APIError("Quantity must be greater than 0");
    }

    const updatedCartItem = await updateCartItem(id, { quantity: newQuantity });

    return Response.json(updatedCartItem);
  } catch (error) {
    return handleAPIError(error);
  }
}

// DELETE CART ITEM
export async function DELETE(_: Request, { params }: IDParams) {
  try {
    const { id } = await params;

    const { userId, sessionId } = await validateCartItemRequest(id);

    await getCartItem({ id, sessionId, userId });

    await deleteCartItem(id);

    return Response.json({ message: "Cart item deleted successfully!" });
  } catch (error) {
    return handleAPIError(error);
  }
}
