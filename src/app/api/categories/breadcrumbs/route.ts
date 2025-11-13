import { Prisma } from "@prisma/client";
import { isObjectId } from "lib/validators";
import { APIError, handleAPIError } from "lib/errors";
import { findCategoryById, findCategoryByIdWithInclude } from "../services";
import { Breadcrumb } from "../types";

function createNestedInclude(depth: number): Prisma.CategoryInclude {
  if (depth <= 0) return { parentCategory: false };

  return {
    parentCategory: {
      include: createNestedInclude(depth - 1)
    }
  };
}

export async function POST(req: Request) {
  try {
    const { categoryId } = await req.json();

    if (!categoryId) {
      throw new APIError("Category ID is required", 400);
    }

    if (!isObjectId(categoryId)) {
      throw new APIError("Invalid category ID", 400);
    }

    const category = await findCategoryById(categoryId, { level: true });
    if (!category) {
      throw new APIError("Category not found", 404);
    }

    let findCategories = await findCategoryByIdWithInclude(
      categoryId,
      createNestedInclude(category.level)
    );

    const breadcrumbs: Breadcrumb[] = [];

    while (findCategories) {
      breadcrumbs.unshift({
        id: findCategories.id,
        name: findCategories.name,
        slug: findCategories.slug,
        isCurrent: findCategories.id === categoryId
      });

      findCategories = findCategories.parentCategory as typeof findCategories;
    }

    return Response.json(breadcrumbs);
  } catch (error) {
    return handleAPIError(error);
  }
}
