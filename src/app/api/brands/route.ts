import { createSlug } from "lib/helpers";
import { APIError, handleAPIError } from "lib/errors";
import {
  createBrand,
  findManyBrands,
  findUniqueBrand,
  findUniqueCategory
} from "./services";
import { checkIsAdmin } from "../check-user-role";
import { validationSchema } from "./schema";
import { BrandPayload } from "./types";

export async function POST(req: Request) {
  try {
    const [isAdmin, body] = await Promise.all([
      checkIsAdmin(),
      req.json() as Promise<BrandPayload>
    ]);

    if (!isAdmin) {
      throw new APIError("Unauthorized: Admin access required", 401);
    }

    const validation = validationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message, 400);
    }

    let { name, slug, image, logo, isFeatured, isNew, categoryId } = validation.data;

    if (!slug) {
      slug = createSlug(name);
    }

    const [categoryExists, existingBrand] = await Promise.all([
      findUniqueCategory(categoryId),
      findUniqueBrand(slug, { id: true })
    ]);

    if (!categoryExists) {
      throw new APIError(`Category with ID "${categoryId}" not found`, 404);
    }

    if (existingBrand) {
      throw new APIError(`Brand with slug "${slug}" already exists`, 409);
    }

    const createdBrand = await createBrand({
      name,
      logo,
      slug,
      image,
      isNew,
      isFeatured,
      category: {
        connect: { id: categoryId }
      }
    });

    return Response.json(createdBrand, { status: 201 });
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function GET() {
  try {
    const brands = await findManyBrands({
      id: true,
      name: true,
      slug: true,
      image: true,
      logo: true,
      isNew: true,
      isFeatured: true,
      categoryId: true
    });

    return Response.json(brands);
  } catch (error) {
    return handleAPIError(error);
  }
}
