import { APIError, handleAPIError } from "lib/errors";
import { isObjectId, isValidSlug } from "lib/validators";
import { checkIsAdmin } from "app/api/check-user-role";
import { categoryUpdateValidationSchema } from "../schema";
import { CategoryUpdatePayload } from "../types";
import { SlugParams } from "app/api/types";
import {
  updateCategory,
  findCategoryById,
  findCategoryBySlug,
  deleteCategoryWithChildren
} from "../services";

export async function PATCH(req: Request, { params }: SlugParams) {
  try {
    const { slug } = await params;

    if (!isValidSlug(slug)) {
      throw new APIError("Invalid category slug");
    }

    const [isAdmin, body] = await Promise.all([
      checkIsAdmin(),
      req.json() as Promise<CategoryUpdatePayload>
    ]);

    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = categoryUpdateValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    const { name, coverImage, icon, image, isFeatured, isNew, parentCategoryId } =
      validation.data;

    let level = validation.data.level;

    const findCategory = await findCategoryBySlug(slug, { id: true });
    if (!findCategory) {
      throw new APIError("Category doesn't exist", 404);
    }

    // UPDATE CATEGORY LEVEL IF PARENT CATEGORY IS CHANGED
    if (parentCategoryId) {
      if (!isObjectId(parentCategoryId)) {
        throw new APIError("Invalid parent category id");
      }

      const parentCategory = await findCategoryById(parentCategoryId, { level: true });
      if (!parentCategory) {
        throw new APIError("Parent category not found", 404);
      }

      level = parentCategory.level + 1;
    }

    const updatedCategory = await updateCategory(slug, {
      name,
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

    return Response.json(updatedCategory);
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function GET(_: Request, { params }: SlugParams) {
  try {
    const { slug } = await params;
    if (!isValidSlug(slug)) {
      throw new APIError("Invalid category slug");
    }

    const category = await findCategoryBySlug(slug, {
      id: true,
      name: true,
      slug: true,
      icon: true,
      image: true,
      isNew: true,
      level: true,
      coverImage: true,
      isFeatured: true,
      parentCategoryId: true
    });

    if (!category) {
      throw new APIError("Category doesn't exist", 404);
    }

    return Response.json(category);
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function DELETE(_: Request, { params }: SlugParams) {
  try {
    const { slug } = await params;
    if (!isValidSlug(slug)) {
      throw new APIError("Invalid category slug");
    }

    const [isAdmin, category] = await Promise.all([
      checkIsAdmin(),
      findCategoryBySlug(slug, { id: true, icon: true })
    ]);

    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    if (!category) {
      throw new APIError("Category doesn't exist", 404);
    }

    await deleteCategoryWithChildren(category.id);

    return Response.json({ message: "Category deleted successfully" });
  } catch (error) {
    return handleAPIError(error);
  }
}
