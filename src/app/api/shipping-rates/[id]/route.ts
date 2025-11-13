import { APIError, handleAPIError } from "lib/errors";
import { isObjectId } from "lib/validators";
import { updateShippingRate, deleteShippingRate, getShippingRateById } from "../services";
import { checkIsAdmin } from "app/api/check-user-role";
import { updateShippingRateValidationSchema } from "../schema";
import { IDParams } from "app/api/types";

export async function PATCH(req: Request, { params }: IDParams) {
  try {
    const { id } = await params;

    if (!isObjectId(id)) {
      throw new APIError("Invalid shipping rate id");
    }

    const [isAdmin, body] = await Promise.all([checkIsAdmin(), req.json()]);

    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = updateShippingRateValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    const { rate, shippingMethodId, shippingZoneId } = validation.data;

    const shippingRate = await getShippingRateById(id);
    if (!shippingRate) {
      throw new APIError("Shipping Rate doesn't exist", 404);
    }

    await updateShippingRate({
      id,
      rate,
      shippingZoneId,
      shippingMethodId
    });

    return Response.json(
      { message: "Shipping Rate updated successfully!" },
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
      throw new APIError("Invalid shipping rate id");
    }

    const isAdmin = await checkIsAdmin();
    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const shippingRate = await getShippingRateById(id);
    if (!shippingRate) {
      throw new APIError("Shipping Rate doesn't exist", 404);
    }

    await deleteShippingRate(id);

    return Response.json({ message: "Shipping Rate deleted successfully" });
  } catch (error) {
    return handleAPIError(error);
  }
}
