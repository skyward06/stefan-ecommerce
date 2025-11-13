import { APIError, handleAPIError } from "lib/errors";
import { isAllValidObjectId, isValidSlug, sanitizeInput } from "lib/validators";
import { updateCollectionValidationSchema } from "../schema";
import { checkIsSellerOrAdmin } from "app/api/check-user-role";
import { SlugParams } from "app/api/types";
import { UpdateCollectionPayload } from "../type";
import {
  getManyProducts,
  findCollectionBySlug,
  deleteCollectionBySlug,
  updateCollectionBySlug
} from "../services";

export async function PATCH(req: Request, { params }: SlugParams) {
  try {
    const { slug } = await params;

    if (!isValidSlug(slug)) {
      throw new APIError("Invalid collection slug");
    }

    const [user, body] = await Promise.all([
      checkIsSellerOrAdmin(),
      req.json() as Promise<UpdateCollectionPayload>
    ]);

    if (!user) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = updateCollectionValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    const { name, products } = validation.data;

    const collection = await findCollectionBySlug(slug, { id: true });
    if (!collection) {
      throw new APIError("Collection doesn't exist", 404);
    }

    // VALIDATE PRODUCT IDS AND VERIFY EXISTENCE
    if (products && products.length > 0) {
      // if (!isAllValidObjectId(products)) {
      //   throw new APIError("Invalid product id");
      // }

      const productsExist = await getManyProducts(products as string[]);
      if (productsExist.length !== products.length) {
        throw new APIError("One or more products not found", 404);
      }
    }

    const updatedCollection = await updateCollectionBySlug(slug, {
      name,
      products: {
        set: products?.map((id) => ({ id }))
      }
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
      throw new APIError("Invalid collection slug");
    }

    const user = await checkIsSellerOrAdmin();
    if (!user) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const collection = await findCollectionBySlug(slug, {
      id: true,
      name: true,
      slug: true,
      products: {
        select: {
          id: true,
          name: true,
          images: true
        }
      }
    });

    if (!collection) {
      throw new APIError("Collection doesn't exist", 404);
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
      throw new APIError("Invalid collection slug");
    }

    const [user, collection] = await Promise.all([
      checkIsSellerOrAdmin(),
      findCollectionBySlug(slug, { id: true })
    ]);

    if (!user) {
      throw new APIError("Unauthorized Access!", 401);
    }

    if (!collection) {
      throw new APIError("Collection doesn't exist", 404);
    }

    await deleteCollectionBySlug(slug);
    return Response.json({ message: "Collection deleted successfully" });
  } catch (error) {
    return handleAPIError(error);
  }
}
