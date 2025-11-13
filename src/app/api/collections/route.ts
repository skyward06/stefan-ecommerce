import { createSlug } from "lib/helpers";
import { APIError, handleAPIError } from "lib/errors";
import { isAllValidObjectId } from "lib/validators";
import { checkIsSellerOrAdmin } from "../check-user-role";
import { collectionValidationSchema } from "./schema";
import { CollectionPayload } from "./type";
import {
  getManyProducts,
  createCollection,
  findCollectionBySlug,
  getAllCollectionsWithProducts
} from "./services";

export async function POST(req: Request) {
  try {
    const [user, body] = await Promise.all([
      checkIsSellerOrAdmin(),
      req.json() as Promise<CollectionPayload>
    ]);

    if (!user) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = collectionValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    let { name, products } = validation.data;

    const slug = createSlug(name);

    const findCollection = await findCollectionBySlug(slug, { id: true });
    if (findCollection) {
      throw new APIError("Collection already exists with this name", 409);
    }

    // if (!isAllValidObjectId(products)) {
    //   throw new APIError("Invalid product id format");
    // }

    const productsExist = await getManyProducts(products);
    if (productsExist.length !== products.length) {
      throw new APIError("One or more products not found", 404);
    }

    await createCollection({
      name,
      slug,
      products: {
        connect: products.map((id) => ({ id }))
      }
    });

    return Response.json(
      { message: "Collection created successfully!" },
      { status: 201 }
    );
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function GET() {
  try {
    const user = await checkIsSellerOrAdmin();
    if (!user) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const collections = await getAllCollectionsWithProducts();

    return Response.json(collections);
  } catch (error) {
    return handleAPIError(error);
  }
}
