import { isValidSlug } from "lib/validators";
import { APIError, handleAPIError } from "lib/errors";
import { checkIsAdmin } from "app/api/check-user-role";
import { updateValidationSchema } from "../schema";
import { SlugParams } from "app/api/types";
import { BrandUpdatePayload } from "../types";
import {
  deleteBrand,
  updateBrand,
  findUniqueBrand,
  findUniqueCategory,
  findUniqueBrandByName
} from "../services";

export async function PATCH(req: Request, { params }: SlugParams) {
  try {
    const { slug } = await params;

    if (!isValidSlug(slug)) {
      throw new APIError("Invalid brand slug");
    }

    const [isAdmin, body] = await Promise.all([
      checkIsAdmin(),
      req.json() as Promise<BrandUpdatePayload>
    ]);

    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = updateValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    const { name, isFeatured, image, logo, isNew, categoryId } = validation.data;

    if (categoryId) {
      const categoryExists = await findUniqueCategory(categoryId);
      if (!categoryExists) {
        throw new APIError("Category doesn't exists", 404);
      }
    }

    const existingBrand = await findUniqueBrand(slug, { logo: true, id: true });
    if (!existingBrand) {
      throw new APIError("Brand doesn't exists", 404);
    }

    if (name) {
      const brandExists = await findUniqueBrandByName(name, existingBrand.id);
      if (brandExists) {
        throw new APIError("Brand already exists with this name", 400);
      }
    }

    const updatedBrand = await updateBrand(slug, {
      name,
      logo,
      image,
      isNew,
      isFeatured,
      ...(categoryId && {
        category: {
          connect: { id: categoryId }
        }
      })
    });

    return Response.json(updatedBrand);
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function GET(_: Request, { params }: SlugParams) {
  try {
    const { slug } = await params;

    if (!isValidSlug(slug)) {
      throw new APIError("Invalid brand slug");
    }

    const brand = await findUniqueBrand(slug, {
      id: true,
      name: true,
      slug: true,
      image: true,
      logo: true,
      isNew: true,
      isFeatured: true,
      categoryId: true
    });

    if (!brand) {
      throw new APIError("Brand doesn't exists", 404);
    }

    return Response.json(brand);
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function DELETE(_: Request, { params }: SlugParams) {
  try {
    const { slug } = await params;
    if (!isValidSlug(slug)) {
      throw new APIError("Invalid brand slug");
    }

    const [isAdmin, existingBrand] = await Promise.all([
      checkIsAdmin(),
      findUniqueBrand(slug, { logo: true, name: true })
    ]);

    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    if (!existingBrand) {
      throw new APIError("Brand doesn't exists", 404);
    }

    await deleteBrand(slug);

    return Response.json({ message: "Brand deleted successfully" });
  } catch (error) {
    return handleAPIError(error);
  }
}
