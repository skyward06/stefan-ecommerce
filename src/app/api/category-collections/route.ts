import { APIError, handleAPIError } from "lib/errors";
import { createSlug } from "lib/helpers";
import { checkIsAdmin } from "../check-user-role";
import {
  getManyCategories,
  createCategoryCollection,
  findCategoryCollectionBySlug,
  getAllCategoryCollectionsWithCategories
} from "./services";
import { collectionValidationSchema } from "./schema";
import { CollectionPayload } from "./type";

export async function POST(req: Request) {
  try {
    const [isAdmin, body] = await Promise.all([
      checkIsAdmin(),
      req.json() as Promise<CollectionPayload>
    ]);

    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = collectionValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    const { name, categories } = validation.data;

    const slug = createSlug(name);

    const [findCollection, categoriesExist] = await Promise.all([
      findCategoryCollectionBySlug(slug, { id: true }),
      getManyCategories(categories)
    ]);

    if (findCollection) {
      throw new APIError("Category collection already exists with this name", 409);
    }

    if (categoriesExist.length !== categories.length) {
      throw new APIError("One or more categories not found", 404);
    }

    await createCategoryCollection({
      name,
      slug,
      categories: { connect: categories.map((id) => ({ id })) }
    });

    return Response.json(
      { message: "Category collection created successfully!" },
      { status: 201 }
    );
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

    const collections = await getAllCategoryCollectionsWithCategories();

    return Response.json(collections);
  } catch (error) {
    return handleAPIError(error);
  }
}
