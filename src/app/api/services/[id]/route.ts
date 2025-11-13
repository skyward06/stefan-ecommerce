import { isObjectId } from "lib/validators";
import { APIError, handleAPIError } from "lib/errors";
import { deleteService, findServiceById, updateService } from "../services";
import { checkIsAdmin } from "app/api/check-user-role";
import { updateServiceValidationSchema } from "../schema";
import { IDParams } from "app/api/types";
import { UpdateServicePayload } from "../types";

export async function PATCH(req: Request, { params }: IDParams) {
  try {
    const { id } = await params;

    if (!isObjectId(id)) {
      throw new APIError("Params ID must be a valid ObjectId");
    }

    const [isAdmin, body] = await Promise.all([
      checkIsAdmin(),
      req.json() as Promise<UpdateServicePayload>
    ]);

    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = updateServiceValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    const hasService = await findServiceById(id, { id: true });
    if (!hasService) {
      throw new APIError("Service doesn't exist", 404);
    }

    const { icon, title, description } = validation.data;

    await updateService(id, { icon, title, description });

    return Response.json({ message: "Service Updated Successfully" });
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function GET(_: Request, { params }: IDParams) {
  try {
    const { id } = await params;

    if (!isObjectId(id)) {
      throw new APIError("Params ID must be a valid ObjectId");
    }

    const service = await findServiceById(id, {
      id: true,
      icon: true,
      title: true,
      description: true
    });

    if (!service) {
      throw new APIError("Service doesn't exist", 404);
    }

    return Response.json(service);
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function DELETE(_: Request, { params }: IDParams) {
  try {
    const { id } = await params;

    if (!isObjectId(id)) {
      throw new APIError("Params ID must be a valid ObjectId");
    }

    const [isAdmin, service] = await Promise.all([
      checkIsAdmin(),
      findServiceById(id, { id: true })
    ]);

    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    if (!service) {
      throw new APIError("Service doesn't exist", 404);
    }

    await deleteService(id);

    return Response.json({ message: "Service deleted successfully" });
  } catch (error) {
    return handleAPIError(error);
  }
}
