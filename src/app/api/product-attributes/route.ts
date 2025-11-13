import { createSlug } from "lib/helpers";
import { APIError, handleAPIError } from "lib/errors";
import { checkIsAdmin } from "../check-user-role";
import { attributeValidationSchema } from "./schema";
import { AttributePayload } from "./types";
import {
  createAttribute,
  getAllAttributes,
  findAttributeBySlug,
  findAllAttributeValues
} from "./services";

// HANDLER CREATE NEW PRODUCT ATTRIBUTE
export async function POST(req: Request) {
  try {
    const [isAdmin, body] = await Promise.all([
      checkIsAdmin(),
      req.json() as Promise<AttributePayload>
    ]);

    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = attributeValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    let { name, slug, values } = validation.data;

    if (!slug) {
      slug = createSlug(name);
    }

    const [findAttribute, attributeValues] = await Promise.all([
      findAttributeBySlug(slug, { id: true }),
      findAllAttributeValues(values)
    ]);

    if (findAttribute) {
      throw new APIError("Attribute is already associated", 400);
    }

    if (attributeValues.length > 0) {
      throw new APIError("Attribute values are already associated");
    }

    const createdAttribute = await createAttribute({
      name,
      slug,
      values: {
        createMany: {
          data: values.map((value) => ({ value }))
        }
      }
    });

    return Response.json(createdAttribute, { status: 201 });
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

    const attributes = await getAllAttributes();

    return Response.json(attributes);
  } catch (error) {
    return handleAPIError(error);
  }
}
