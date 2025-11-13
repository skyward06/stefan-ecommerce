import { APIError, handleAPIError } from "lib/errors";
import { isObjectId } from "lib/validators";
import { checkIsAdmin } from "app/api/check-user-role";
import {
  getState,
  deleteState,
  updateState,
  getStateById,
  getCountryById
} from "../services";
import { updateStateValidationSchema } from "../schema";
import { IDParams } from "app/api/types";
import { UpdateStatePayload } from "../type";

export async function PATCH(req: Request, { params }: IDParams) {
  try {
    const { id } = await params;

    if (!isObjectId(id)) {
      throw new APIError("Invalid state id");
    }

    const [isAdmin, body] = await Promise.all([
      checkIsAdmin(),
      req.json() as Promise<UpdateStatePayload>
    ]);

    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = updateStateValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    const { name, countryId } = validation.data;

    const state = await getStateById(id);
    if (!state) {
      throw new APIError("State doesn't exist", 404);
    }

    if (countryId) {
      const country = await getCountryById(countryId);
      if (!country) {
        throw new APIError("Country doesn't exist", 404);
      }

      const stateExists = await getState(name || state.name, countryId);
      if (stateExists) {
        throw new APIError("State already exists with this country", 400);
      }
    }

    if (name) {
      const stateExists = await getState(name, countryId || state.countryId);
      if (stateExists) {
        throw new APIError("State already exists with this country", 400);
      }
    }

    const updatedState = await updateState({ id, name, countryId });
    return Response.json(updatedState);
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function DELETE(_: Request, { params }: IDParams) {
  try {
    const { id } = await params;

    if (!isObjectId(id)) {
      throw new APIError("Invalid state id");
    }

    const isAdmin = await checkIsAdmin();
    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const state = await getStateById(id);
    if (!state) {
      throw new APIError("State doesn't exist", 404);
    }

    await deleteState(id);

    return Response.json({ message: "State deleted successfully" });
  } catch (error) {
    return handleAPIError(error);
  }
}
