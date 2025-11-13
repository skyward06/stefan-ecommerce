import { APIError, handleAPIError } from "lib/errors";
import { checkUserLoggedIn } from "../check-user-role";
import {
  createAddress,
  findOneAddress,
  findManyAddress,
  findCountryById,
  findCityByIdAndStateId,
  findStateByIdAndCountryId
} from "./services";
import { validationSchema } from "./schema";
import { CreatePayload } from "./types";

export async function POST(req: Request) {
  try {
    const [user, body] = await Promise.all([
      checkUserLoggedIn(),
      req.json() as Promise<CreatePayload>
    ]);

    if (!user) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = validationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message, 400);
    }

    const { name, stateId, cityId, countryId, phone, addressLine } = validation.data;

    const addressExists = await findOneAddress({ name, userId: user.id! });
    if (addressExists) {
      throw new APIError("Address already exists with given name", 400);
    }

    const [country, state, city] = await Promise.all([
      findCountryById(countryId!),
      findStateByIdAndCountryId(stateId!, countryId!),
      findCityByIdAndStateId(cityId!, stateId!)
    ]);

    if (!country || !state || !city) {
      throw new APIError("Invalid country, state or city", 400);
    }

    const createdAddress = await createAddress({
      name,
      phone,
      stateId,
      cityId,
      countryId,
      addressLine,
      userId: user.id!
    });

    return Response.json(createdAddress, { status: 201 });
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function GET() {
  try {
    const user = await checkUserLoggedIn();
    if (!user || !user.id) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const addresses = await findManyAddress(user.id);

    return Response.json(addresses);
  } catch (error) {
    return handleAPIError(error);
  }
}
