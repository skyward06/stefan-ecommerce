import { NextRequest } from "next/server";
import { isObjectId } from "lib/validators";
import { APIError, handleAPIError } from "lib/errors";
import { checkIsAdmin } from "../check-user-role";
import { shippingMethodValidationSchema } from "./schema";
import {
  getAddressById,
  createShippingMethod,
  getAllShippingMethods,
  getShippingZoneByCity,
  getShippingMethodByName
} from "./services";

export async function POST(req: Request) {
  try {
    const [isAdmin, body] = await Promise.all([checkIsAdmin(), req.json()]);

    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = shippingMethodValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    const { name, rate } = validation.data;

    const shippingMethod = await getShippingMethodByName(name);
    if (shippingMethod) {
      throw new APIError("Shipping method already exists", 404);
    }

    await createShippingMethod(name, rate);

    return Response.json(
      { message: "Shipping method created successfully!" },
      { status: 201 }
    );
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const addressId = searchParams.get("addressId");

    // If addressId is provided, get shipping methods with rates for that address
    if (addressId && isObjectId(addressId)) {
      const shippingMethodsWithRates = await getShippingMethodsByAddress(addressId);
      return Response.json(shippingMethodsWithRates);
    }

    const isAdmin = await checkIsAdmin();
    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const shippingMethods = await getAllShippingMethods();
    return Response.json(shippingMethods);
  } catch (error) {
    return handleAPIError(error);
  }
}

interface ShippingMethod {
  id: string;
  name: string;
  shippingRate?: {
    id: string;
    rate: number;
    shippingMethodId: string;
    shippingZoneId: string | null;
  };
}

interface Result {
  totalMethods: number;
  message: null | string;
  shippingMethods: ShippingMethod[];
}

async function getShippingMethodsByAddress(addressId: string): Promise<Result> {
  const address = await getAddressById(addressId);

  if (!address) {
    throw new APIError("Address not found", 404);
  }

  // Find shipping zones that include this city
  const shippingZone = await getShippingZoneByCity(address.cityId);

  if (!shippingZone) {
    return {
      totalMethods: 0,
      shippingMethods: [],
      message: "No shipping methods available for this location"
    };
  }

  // Transform shipping methods with shipping rates
  const shippingMethods = shippingZone.shippingMethods.map((method) => ({
    id: method.id,
    name: method.name,
    shippingRate: method.shippingRates.find((sr) => {
      // return method.shippingRates.length > 1
      //   ? sr.shippingZoneId === shippingZone.id
      //   : sr.shippingZoneId === null;

      return sr.shippingZoneId === shippingZone.id || sr.shippingZoneId === null;
    })
  }));

  return {
    message: null,
    shippingMethods,
    totalMethods: shippingMethods.length
  };
}
