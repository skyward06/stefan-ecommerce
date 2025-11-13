import { APIError, handleAPIError } from "lib/errors";
import { isObjectId } from "lib/validators";
import { checkIsAdmin } from "app/api/check-user-role";
import { deleteCountry, getCountryById, updateCountry } from "../services";
import { updateCountryValidationSchema } from "../schema";
import { IDParams } from "app/api/types";
import { UpdateCountryPayload } from "../type";

export async function PATCH(req: Request, { params }: IDParams) {
  try {
    const { id } = await params;

    if (!isObjectId(id)) {
      throw new APIError("Invalid country id");
    }

    const [isAdmin, body] = await Promise.all([
      checkIsAdmin(),
      req.json() as Promise<UpdateCountryPayload>
    ]);

    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = updateCountryValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    const { name, code } = validation.data;

    const country = await getCountryById(id);
    if (!country) {
      throw new APIError("Country doesn't exist", 404);
    }

    const updatedCountry = await updateCountry({ id, name, code });

    return Response.json(updatedCountry);
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function DELETE(_: Request, { params }: IDParams) {
  try {
    const { id } = await params;

    if (!isObjectId(id)) {
      throw new APIError("Invalid country id");
    }

    const isAdmin = await checkIsAdmin();
    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const country = await getCountryById(id);
    if (!country) {
      throw new APIError("Country doesn't exist", 404);
    }

    await deleteCountry(id);

    return Response.json({ message: "Country deleted successfully" });
  } catch (error) {
    return handleAPIError(error);
  }
}
