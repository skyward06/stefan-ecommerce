import { isObjectId } from "lib/validators";
import { APIError, handleAPIError } from "lib/errors";
import { deleteSetting, findSettingById, updateSetting } from "../services";
import { checkIsAdmin } from "app/api/check-user-role";
import { updateSettingsValidationSchema } from "../schema";
import { IDParams } from "app/api/types";
import { UpdateSettingPayload } from "../types";

export async function PATCH(req: Request, { params }: IDParams) {
  try {
    const { id } = await params;

    if (!isObjectId(id)) {
      throw new APIError("Params ID must be a valid MongoDB ObjectId");
    }

    const [isAdmin, body] = await Promise.all([
      checkIsAdmin(),
      req.json() as Promise<UpdateSettingPayload>
    ]);

    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = updateSettingsValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    const findSettings = await findSettingById(id);
    if (!findSettings) {
      throw new APIError("Settings doesn't exists", 404);
    }

    await updateSetting(id, body.value);

    return Response.json({ message: "Settings updated successfully!" });
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function GET(_: Request, { params }: IDParams) {
  try {
    const { id } = await params;

    if (!isObjectId(id)) {
      throw new APIError("Params ID must be a valid MongoDB ObjectId", 400);
    }

    const settings = await findSettingById(id);
    if (!settings) {
      throw new APIError("Settings doesn't exists", 404);
    }

    return Response.json(settings);
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function DELETE(_: Request, { params }: IDParams) {
  try {
    const { id } = await params;

    if (!isObjectId(id)) {
      throw new APIError("Params ID must be a valid MongoDB ObjectId", 400);
    }

    const [isAdmin, settings] = await Promise.all([checkIsAdmin(), findSettingById(id)]);

    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    if (!settings) {
      throw new APIError("Settings doesn't exists", 404);
    }

    await deleteSetting(id);

    return Response.json({ message: "Settings deleted successfully!" });
  } catch (error) {
    return handleAPIError(error);
  }
}
