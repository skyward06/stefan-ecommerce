import { APIError, handleAPIError } from "lib/errors";
import { createSetting, findSettingByName, getAllSettings } from "./services";
import { checkIsAdmin } from "../check-user-role";
import { settingsValidationSchema } from "./schema";
import { SettingPayload } from "./types";

export async function POST(req: Request) {
  try {
    const [isAdmin, body] = await Promise.all([
      checkIsAdmin(),
      req.json() as Promise<SettingPayload>
    ]);

    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = settingsValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    const { name, value } = validation.data;

    const hasSetting = await findSettingByName(name);

    if (hasSetting) {
      throw new APIError("Setting already exists", 400);
    }

    const settings = await createSetting(name, value);

    return Response.json(settings);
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

    const settings = await getAllSettings();

    return Response.json(settings);
  } catch (error) {
    return handleAPIError(error);
  }
}
