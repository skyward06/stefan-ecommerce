import { isValidSlug, sanitizeOutput } from "lib/validators";
import { APIError, handleAPIError } from "lib/errors";
import { checkIsSellerOrAdmin } from "app/api/check-user-role";
import { updateProductValidationSchema } from "../schema";
import { SlugParams } from "app/api/types";
import { UpdateProductPayload } from "../types";
import {
  deleteProduct,
  updateProduct,
  findUniqueProduct,
  findManyAttributes,
  findBrandThrowError,
  findCategoryThrowError,
  findManyAttributeValues,
  findManufacturerThrowError
} from "../services";

export async function PATCH(req: Request, { params }: SlugParams) {
  try {
    const { slug } = await params;

    if (!isValidSlug(slug)) {
      throw new APIError("Invalid product slug");
    }

    const [user, body] = await Promise.all([
      checkIsSellerOrAdmin(),
      req.json() as Promise<UpdateProductPayload>
    ]);

    if (!user) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = updateProductValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    const {
      name,
      unit,
      price,
      isNew,
      brand,
      images,
      category,
      quantity,
      salePrice,
      isFeatured,
      flashDeals,
      description,
      isPublished,
      shortDescription,
      seoDescription,
      manufacturer,
      seoTitle,
      seoKeywords,
      sku,
      attributes = [],
      attributeValues = []
    } = validation.data;

    const findProduct = await findUniqueProduct({
      where: { slug },
      select: {
        id: true,
        brandId: true,
        categoryId: true,
        manufacturerId: true
      }
    });

    if (!findProduct) {
      throw new APIError("Product doesn't exist with given slug", 404);
    }

    if (brand && brand !== findProduct.brandId) {
      await findBrandThrowError(brand);
    }

    if (category && category !== findProduct.categoryId) {
      await findCategoryThrowError(category);
    }

    if (manufacturer && manufacturer !== findProduct.manufacturerId) {
      await findManufacturerThrowError(manufacturer);
    }

    if (attributes.length > 0) {
      const attributesExists = await findManyAttributes(attributes);

      if (attributesExists.length !== attributes.length) {
        throw new APIError("One or more attribute IDs are don't exist", 404);
      }
    }

    if (attributeValues.length > 0) {
      const attributeValuesExists = await findManyAttributeValues(attributeValues);

      if (attributeValuesExists.length !== attributeValues.length) {
        throw new APIError("One or more attribute value IDs are don't exist", 404);
      }
    }

    const updatedProduct = await updateProduct(slug, {
      price,
      isNew,
      images,
      quantity,
      salePrice,
      isFeatured,
      flashDeals,
      isPublished,
      sku,
      unit,
      name,
      seoTitle,
      seoKeywords,
      seoDescription,
      shortDescription,
      description: description ? sanitizeOutput(description) : undefined,
      brand: brand ? { connect: { id: brand } } : { disconnect: true },
      category: category ? { connect: { id: category } } : { disconnect: true },
      manufacturer: manufacturer
        ? { connect: { id: manufacturer } }
        : { disconnect: true },

      // CONNECT PRODUCT ATTRIBUTE | EX -> COLOR, SIZE
      attributes: {
        set: attributes.map((id) => ({ id }))
      },
      // CONNECT PRODUCT ATTRIBUTE VALUES | EX -> RED, GREEN, XL, LG
      attributeValues: {
        set: attributeValues.map((id) => ({ id }))
      }
    });

    return Response.json(updatedProduct);
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function GET(_: Request, { params }: SlugParams) {
  try {
    const { slug } = await params;

    if (!isValidSlug(slug)) {
      throw new APIError("Invalid product slug");
    }

    const product = await findUniqueProduct({
      where: { slug },
      select: {
        id: true,
        name: true,
        brandId: true,
        categoryId: true,
        images: true,
        price: true,
        salePrice: true,
        discount: true,
        unit: true,
        slug: true,
        isNew: true,
        isFeatured: true,
        isPublished: true,
        flashDeals: true,
        rating: true,
        quantity: true,
        description: true,
        shortDescription: true,
        seoTitle: true,
        seoDescription: true,
        shopId: true,
        sku: true,
        userId: true,
        attributeIDs: true,
        attributeValueIDs: true,
        manufacturerId: true
      }
    });

    if (!product) {
      throw new APIError("Product doesn't exist with given slug", 404);
    }

    return Response.json(product);
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function DELETE(_: Request, { params }: SlugParams) {
  try {
    const { slug } = await params;

    if (!isValidSlug(slug)) {
      throw new APIError("Invalid product slug");
    }

    const [user, product] = await Promise.all([
      checkIsSellerOrAdmin(),
      findUniqueProduct({
        where: { slug },
        select: { id: true }
      })
    ]);

    if (!user) {
      throw new APIError("Unauthorized Access!", 401);
    }

    if (!product) {
      throw new APIError("Product doesn't exist with given slug", 404);
    }

    await deleteProduct(slug);

    return Response.json({ message: "Product deleted successfully" });
  } catch (error) {
    return handleAPIError(error);
  }
}
