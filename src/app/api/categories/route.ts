import { createSlug } from "lib/helpers";
import { APIError, handleAPIError } from "lib/errors";
import { isObjectId, sanitizeInput } from "lib/validators";
import { checkIsAdmin } from "../check-user-role";
import { categoryValidationSchema } from "./schema";
import { CategoryPayload } from "./types";
import {
  createCategory,
  findCategoryById,
  findManyCategories,
  findCategoryBySlug
} from "./services";

export async function POST(req: Request) {
  try {
    const [isAdmin, body] = await Promise.all([
      checkIsAdmin(),
      req.json() as Promise<CategoryPayload>
    ]);

    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = categoryValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    const { name, icon, image, coverImage, isFeatured, isNew, parentCategoryId } =
      validation.data;

    let level = validation.data.level || 0;
    const slug = validation.data.slug || createSlug(name);

    const findCategory = await findCategoryBySlug(slug, { id: true });
    if (findCategory) {
      throw new APIError("Category already exist", 409);
    }

    if (parentCategoryId) {
      const category = await findCategoryById(parentCategoryId, { level: true });

      if (!category) {
        throw new APIError("Parent category not found", 404);
      }

      level = category.level + 1;
    }

    const createdCategory = await createCategory({
      name,
      slug,
      icon,
      image,
      isNew,
      level,
      coverImage,
      isFeatured,
      ...(parentCategoryId && {
        parentCategory: {
          connect: {
            id: parentCategoryId
          }
        }
      })
    });

    return Response.json(createdCategory, { status: 201 });
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function GET(_: Request) {
  try {
    const categories = await findManyCategories();
    return Response.json(categories);
  } catch (error) {
    return handleAPIError(error);
  }
}
