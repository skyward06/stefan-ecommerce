import { isValidSlug } from "lib/validators";
import { APIError, handleAPIError } from "lib/errors";
import { checkIsAdmin } from "app/api/check-user-role";
import { deleteAttribute, findAttributeBySlug, updateAttribute } from "../services";
import { updateAttributeValidationSchema } from "../schema";
import { SlugParams } from "app/api/types";
import { UpdateAttributePayload } from "../types";

export async function PATCH(req: Request, { params }: SlugParams) {
  try {
    const { slug } = await params;

    if (!isValidSlug(slug)) {
      throw new APIError("Invalid attribute slug");
    }

    const [isAdmin, body] = await Promise.all([
      checkIsAdmin(),
      req.json() as Promise<UpdateAttributePayload>
    ]);

    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = updateAttributeValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    const { name } = validation.data;

    const findAttribute = await findAttributeBySlug(slug, { id: true });
    if (!findAttribute) {
      throw new APIError("Attribute doesn't exists", 404);
    }

    const updatedAttribute = await updateAttribute(slug, { name });

    return Response.json(updatedAttribute);
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function GET(_: Request, { params }: SlugParams) {
  try {
    const { slug } = await params;

    if (!isValidSlug(slug)) {
      throw new APIError("Invalid attribute slug");
    }

    const attribute = await findAttributeBySlug(slug, {
      id: true,
      name: true,
      slug: true,
      values: {
        select: {
          id: true,
          value: true
        }
      }
    });

    if (!attribute) {
      throw new APIError("Attribute doesn't exists", 404);
    }

    return Response.json(attribute);
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function DELETE(_: Request, { params }: SlugParams) {
  try {
    const { slug } = await params;

    if (!isValidSlug(slug)) {
      throw new APIError("Invalid attribute slug");
    }

    const [isAdmin, attribute] = await Promise.all([
      checkIsAdmin(),
      findAttributeBySlug(slug, { id: true })
    ]);

    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    if (!attribute) {
      throw new APIError("Attribute doesn't exists", 404);
    }

    await deleteAttribute(slug);

    return Response.json({ message: "Product Attribute deleted successfully" });
  } catch (error) {
    return handleAPIError(error);
  }
}
