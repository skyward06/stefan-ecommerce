import { isObjectId } from "lib/validators";
import { handleAPIError, APIError } from "lib/errors";
import { updateManufacturerValidationSchema } from "../schema";
import { checkIsAdmin } from "app/api/check-user-role";
import { IDParams } from "app/api/types";
import { UpdateManufacturerPayload } from "../type";
import {
  deleteManufacturer,
  updateManufacturer,
  findManufacturerById,
  findManufacturerByEmail
} from "../services";

export async function PATCH(req: Request, { params }: IDParams) {
  try {
    const { id } = await params;

    if (!isObjectId(id)) {
      throw new APIError("Invalid Manufacturer ID");
    }

    const [user, body] = await Promise.all([
      checkIsAdmin(),
      req.json() as Promise<UpdateManufacturerPayload>
    ]);

    if (!user) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = updateManufacturerValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    let { name, country, email, phone, website } = validation.data;

    const manufacturer = await findManufacturerById(id, { id: true });
    if (!manufacturer) {
      throw new APIError("Manufacturer not found", 404);
    }

    if (email) {
      const findManufacturer = await findManufacturerByEmail({ email, id: { not: id } });
      if (findManufacturer) {
        throw new APIError("Manufacturer already exists with this email");
      }
    }

    const updatedManufacturer = await updateManufacturer(id, {
      name,
      email,
      phone,
      website,
      country
    });

    return Response.json(updatedManufacturer);
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function GET(_: Request, { params }: IDParams) {
  try {
    const { id } = await params;

    if (!isObjectId(id)) {
      throw new APIError("Invalid Manufacturer ID");
    }

    const user = await checkIsAdmin();
    if (!user) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const manufacturer = await findManufacturerById(id, {
      id: true,
      name: true,
      email: true,
      phone: true,
      country: true,
      website: true
    });

    if (!manufacturer) {
      throw new APIError("Manufacturer not found", 404);
    }

    return Response.json(manufacturer);
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function DELETE(_: Request, { params }: IDParams) {
  try {
    const { id } = await params;

    if (!isObjectId(id)) {
      throw new APIError("Invalid Manufacturer ID");
    }

    const [user, manufacturer] = await Promise.all([
      checkIsAdmin(),
      findManufacturerById(id, { id: true })
    ]);

    if (!user) {
      throw new APIError("Unauthorized Access!", 401);
    }

    if (!manufacturer) {
      throw new APIError("Manufacturer not found", 404);
    }

    await deleteManufacturer(id);

    return Response.json({ message: "Manufacturer deleted successfully" });
  } catch (error) {
    return handleAPIError(error);
  }
}
