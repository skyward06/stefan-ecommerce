import { APIError, handleAPIError } from "lib/errors";
import { checkIsAdmin } from "../check-user-role";
import { shippingRateValidationSchema } from "./schema";
import { createShippingRate, getShippingRate, getAllShippingRates } from "./services";

export async function POST(req: Request) {
  try {
    const [isAdmin, body] = await Promise.all([checkIsAdmin(), req.json()]);

    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = shippingRateValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    const { rate, shippingMethodId, shippingZoneId } = validation.data;

    const shippingRate = await getShippingRate(shippingMethodId, shippingZoneId);
    if (shippingRate) {
      throw new APIError("Shipping Rate already exists", 404);
    }

    await createShippingRate({
      rate,
      shippingZoneId,
      shippingMethodId
    });

    return Response.json(
      { message: "Shipping Rate created successfully!" },
      { status: 201 }
    );
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function GET() {
  try {
    const isAdmin = await checkIsAdmin();

    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const shippingZones = await getAllShippingRates();
    return Response.json(shippingZones);
  } catch (error) {
    return handleAPIError(error);
  }
}
