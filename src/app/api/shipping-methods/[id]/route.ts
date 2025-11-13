import { APIError, handleAPIError } from "lib/errors";
import { isObjectId } from "lib/validators";
import {
  findShippingRate,
  updateShippingRate,
  deleteShippingMethod,
  updateShippingMethod,
  getShippingMethodById
} from "../services";
import { checkIsAdmin } from "app/api/check-user-role";
import { updateShippingMethodValidationSchema } from "../schema";
import { IDParams } from "app/api/types";
import { UpdateShippingMethodPayload } from "../type";

export async function PATCH(req: Request, { params }: IDParams) {
  try {
    const { id } = await params;

    if (!isObjectId(id)) {
      throw new APIError("Invalid shipping method id");
    }

    const [isAdmin, body] = await Promise.all([
      checkIsAdmin(),
      req.json() as Promise<UpdateShippingMethodPayload>
    ]);

    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = updateShippingMethodValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    const { name, rate } = validation.data;

    const shippingMethod = await getShippingMethodById(id);
    if (!shippingMethod) {
      throw new APIError("Shipping Method doesn't exist", 404);
    }

    if (name) {
      await updateShippingMethod(id, name);
    }

    if (rate) {
      const shippingRate = await findShippingRate(id);

      if (!shippingRate) {
        throw new APIError("Shipping rate doesn't exist", 404);
      }

      await updateShippingRate(shippingRate.id, rate);
    }

    return Response.json(
      { message: "Shipping Method updated successfully!" },
      { status: 201 }
    );
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function DELETE(_: Request, { params }: IDParams) {
  try {
    const { id } = await params;

    if (!isObjectId(id)) {
      throw new APIError("Invalid shipping method id");
    }

    const isAdmin = await checkIsAdmin();
    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const shippingMethod = await getShippingMethodById(id);
    if (!shippingMethod) {
      throw new APIError("Shipping method doesn't exist", 404);
    }

    await deleteShippingMethod(id);

    return Response.json({ message: "Shipping method deleted successfully" });
  } catch (error) {
    return handleAPIError(error);
  }
}
