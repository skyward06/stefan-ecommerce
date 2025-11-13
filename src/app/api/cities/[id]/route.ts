import { APIError, handleAPIError } from "lib/errors";
import { isObjectId } from "lib/validators";
import { getCity, updateCity, getCityById, getStateById, deleteCity } from "../services";
import { checkIsAdmin } from "app/api/check-user-role";
import { updateCityValidationSchema } from "../schema";
import { IDParams } from "app/api/types";
import { UpdateCityPayload } from "../type";

export async function PATCH(req: Request, { params }: IDParams) {
  try {
    const { id } = await params;

    if (!isObjectId(id)) {
      throw new APIError("Invalid city id");
    }

    const [isAdmin, body] = await Promise.all([
      checkIsAdmin(),
      req.json() as Promise<UpdateCityPayload>
    ]);

    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = updateCityValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    const { name, stateId } = validation.data;

    const city = await getCityById(id);
    if (!city) {
      throw new APIError("City doesn't exist", 404);
    }

    if (stateId) {
      const state = await getStateById(stateId);
      if (!state) {
        throw new APIError("State doesn't exist", 404);
      }

      const cityExists = await getCity(name || city.name, stateId);
      if (cityExists) {
        throw new APIError("City already exists with this state", 400);
      }
    }

    if (name) {
      const cityExists = await getCity(name, stateId || city.stateId);
      if (cityExists) {
        throw new APIError("City already exists with this state", 400);
      }
    }

    const updatedCity = await updateCity({ id, name, stateId });

    return Response.json(updatedCity);
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function DELETE(_: Request, { params }: IDParams) {
  try {
    const { id } = await params;

    if (!isObjectId(id)) {
      throw new APIError("Invalid city id");
    }

    const isAdmin = await checkIsAdmin();
    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const city = await getCityById(id);
    if (!city) {
      throw new APIError("City doesn't exist", 404);
    }

    await deleteCity(id);

    return Response.json({ message: "City deleted successfully" });
  } catch (error) {
    return handleAPIError(error);
  }
}
