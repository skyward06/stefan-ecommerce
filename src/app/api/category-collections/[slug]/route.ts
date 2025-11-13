import { isValidSlug } from "lib/validators";
import { APIError, handleAPIError } from "lib/errors";
import { updateCollectionValidationSchema } from "../schema";
import { checkIsAdmin } from "app/api/check-user-role";
import { SlugParams } from "app/api/types";
import { UpdateCollectionPayload } from "../type";
import {
  getManyCategories,
  findCategoryCollectionBySlug,
  deleteCategoryCollectionBySlug,
  updateCategoryCollectionBySlug
} from "../services";

export async function PATCH(req: Request, { params }: SlugParams) {
  try {
    const { slug } = await params;

    if (!isValidSlug(slug)) {
      throw new APIError("Invalid collection slug");
    }

    const [isAdmin, body] = await Promise.all([
      checkIsAdmin(),
      req.json() as Promise<UpdateCollectionPayload>
    ]);

    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = updateCollectionValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    const { name, categories } = validation.data;

    const collection = await findCategoryCollectionBySlug(slug, { id: true });
    if (!collection) {
      throw new APIError("Collection doesn't exist", 404);
    }

    if (categories && categories.length > 0) {
      const categoriesExist = await getManyCategories(categories as string[]);
      if (categoriesExist.length !== categories.length) {
        throw new APIError("One or more categories not found", 404);
      }
    }

    const updatedCollection = await updateCategoryCollectionBySlug(slug, {
      name,
      ...(categories && {
        categories: {
          set: categories.map((id) => ({ id }))
        }
      })
    });

    return Response.json(updatedCollection);
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function GET(_: Request, { params }: SlugParams) {
  try {
    const { slug } = await params;

    if (!isValidSlug(slug)) {
      throw new APIError("Invalid category collection slug");
    }

    const isAdmin = await checkIsAdmin();
    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const collection = await findCategoryCollectionBySlug(slug, {
      id: true,
      name: true,
      slug: true,
      categories: {
        select: {
          id: true,
          name: true,
          image: true
        }
      }
    });

    if (!collection) {
      throw new APIError("Category collection doesn't exist", 404);
    }

    return Response.json(collection);
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function DELETE(_: Request, { params }: SlugParams) {
  try {
    const { slug } = await params;

    if (!isValidSlug(slug)) {
      throw new APIError("Invalid category collection slug");
    }

    const [isAdmin, collection] = await Promise.all([
      checkIsAdmin(),
      findCategoryCollectionBySlug(slug, { id: true })
    ]);

    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    if (!collection) {
      throw new APIError("Category collection doesn't exist", 404);
    }

    await deleteCategoryCollectionBySlug(slug);
    return Response.json({ message: "Category collection deleted successfully" });
  } catch (error) {
    return handleAPIError(error);
  }
}
