import { NextRequest } from "next/server";
import { APIError, handleAPIError } from "lib/errors";
import { checkIsAdmin, checkUserLoggedIn } from "../check-user-role";
import { getState, getStates, createState } from "./services";
import { stateValidationSchema } from "./schema";

export async function POST(req: Request) {
  try {
    const [isAdmin, body] = await Promise.all([checkIsAdmin(), req.json()]);

    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = stateValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    const { name, countryId } = validation.data;

    const state = await getState(name, countryId);
    if (state) {
      throw new APIError("State already exists", 404);
    }

    await createState({ name, countryId });

    return Response.json({ message: "State created successfully!" }, { status: 201 });
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function GET(req: NextRequest) {
  try {
    const user = await checkUserLoggedIn();

    const { searchParams } = req.nextUrl;

    if (!user) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const countryIds = searchParams.getAll("countryId");

    const states = await getStates(countryIds);
    return Response.json(states);
  } catch (error) {
    return handleAPIError(error);
  }
}
