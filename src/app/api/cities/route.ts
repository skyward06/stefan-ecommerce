import { NextRequest } from "next/server";
import { APIError, handleAPIError } from "lib/errors";
import { checkIsAdmin, checkUserLoggedIn } from "../check-user-role";
import { getCity, createCity, getCities } from "./services";
import { cityValidationSchema } from "./schema";

export async function POST(req: Request) {
  try {
    const [isAdmin, body] = await Promise.all([checkIsAdmin(), req.json()]);

    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = cityValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    const { name, stateId } = validation.data;

    const city = await getCity(name, stateId);
    if (city) {
      throw new APIError("City already exists", 404);
    }

    await createCity({ name, stateId });

    return Response.json({ message: "City created successfully!" }, { status: 201 });
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;

    const user = await checkUserLoggedIn();
    if (!user) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const stateIds = searchParams.getAll("stateId");
    const cities = await getCities(stateIds);
    return Response.json(cities);
  } catch (error) {
    return handleAPIError(error);
  }
}
