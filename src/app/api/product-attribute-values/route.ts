import { APIError, handleAPIError } from "lib/errors";
import { checkIsAdmin } from "../check-user-role";
import { attributeValuesValidationSchema } from "./schema";
import { AttributeValuesPayload } from "./types";
import {
  findAttributeById,
  createAttributeValue,
  getAllAttributeValues,
  findAttributeValueByName
} from "./services";

export async function POST(req: Request) {
  try {
    const [isAdmin, body] = await Promise.all([
      checkIsAdmin(),
      req.json() as Promise<AttributeValuesPayload>
    ]);

    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = attributeValuesValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    const { attributeId, name } = validation.data;

    const [attribute, findAttributeValue] = await Promise.all([
      findAttributeById(attributeId),
      findAttributeValueByName(name)
    ]);

    if (!attribute) {
      throw new APIError("Attribute doesn't exist", 404);
    }

    if (findAttributeValue) {
      throw new APIError("Attribute value already exists");
    }

    const createdAttributeValue = await createAttributeValue({
      value: name,
      attribute: { connect: { id: attributeId } }
    });

    return Response.json(createdAttributeValue, { status: 201 });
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

    const attributeValues = await getAllAttributeValues();
    return Response.json(attributeValues);
  } catch (error) {
    return handleAPIError(error);
  }
}
