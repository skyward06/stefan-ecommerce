import { isObjectId } from "lib/validators";
import { APIError, handleAPIError } from "lib/errors";
import { checkIsAdmin } from "app/api/check-user-role";
import { updateAttributeValuesValidationSchema } from "../schema";
import { IDParams } from "app/api/types";
import { UpdateAttributeValuesPayload } from "../types";
import {
  findAttributeById,
  updateAttributeValue,
  deleteAttributeValue,
  findAttributeValueById
} from "../services";

export async function PATCH(req: Request, { params }: IDParams) {
  try {
    const { id } = await params;

    if (!isObjectId(id)) {
      throw new APIError("Params ID must be a valid MongoDB ObjectId");
    }

    const [isAdmin, body] = await Promise.all([
      checkIsAdmin(),
      req.json() as Promise<UpdateAttributeValuesPayload>
    ]);

    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = updateAttributeValuesValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    let { name, attributeId } = validation.data;

    if (attributeId) {
      const attribute = await findAttributeById(attributeId);
      if (!attribute) {
        throw new APIError("Attribute doesn't exist", 409);
      }
    }

    const findAttributeValue = await findAttributeValueById(id, { id: true });
    if (!findAttributeValue) {
      throw new APIError("Attribute value doesn't exist", 404);
    }

    const updatedAttributeValue = await updateAttributeValue(id, {
      value: name,
      ...(attributeId && {
        attribute: {
          connect: { id: attributeId }
        }
      })
    });

    return Response.json(updatedAttributeValue);
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function GET(_: Request, { params }: IDParams) {
  try {
    const { id } = await params;

    if (!isObjectId(id)) {
      throw new APIError("Params ID must be a valid MongoDB ObjectId");
    }

    const attributeValue = await findAttributeValueById(id, {
      id: true,
      value: true,
      attributeId: true
    });

    if (!attributeValue) {
      throw new APIError("Attribute value doesn't exist", 409);
    }

    return Response.json(attributeValue);
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function DELETE(_: Request, { params }: IDParams) {
  try {
    const { id } = await params;

    if (!isObjectId(id)) {
      throw new APIError("Params ID must be a valid MongoDB ObjectId");
    }

    const [isAdmin, attributeValue] = await Promise.all([
      checkIsAdmin(),
      findAttributeValueById(id, { id: true })
    ]);

    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    if (!attributeValue) {
      throw new APIError("Attribute Value doesn't exist", 404);
    }

    await deleteAttributeValue(id);
    return Response.json({ message: "Attribute value deleted successfully" });
  } catch (error) {
    return handleAPIError(error);
  }
}
