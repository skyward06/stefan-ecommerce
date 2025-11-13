import { randomUUID } from "crypto";
import { createSlug } from "lib/helpers";
import { APIError, handleAPIError } from "lib/errors";
import { checkIsSellerOrAdmin } from "../check-user-role";
import { productValidationSchema } from "./schema";
import { CreateProductPayload } from "./types";
import {
  createProduct,
  findUniqueShop,
  findManyProducts,
  findUniqueProduct,
  findBrandThrowError,
  findCategoryThrowError,
  findManufacturerThrowError,
  findAdminShop
} from "./services";
import { sanitizeOutput } from "lib/validators";

export async function POST(req: Request) {
  try {
    const [user, body] = await Promise.all([
      checkIsSellerOrAdmin(),
      req.json() as Promise<CreateProductPayload>
    ]);

    if (!user) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = productValidationSchema.safeParse(body);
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
      isFeatured,
      salePrice,
      flashDeals,
      description,
      isPublished,
      shortDescription,
      sku,
      manufacturer,
      seoKeywords
    } = validation.data;

    let slug = validation.data.slug;
    const shopId = validation.data.shopId;
    const seoTitle = validation.data.seoTitle || name.slice(0, 70);
    const seoDescription = validation.data.seoDescription || description?.slice(0, 160);

    if (brand) {
      await findBrandThrowError(brand);
    }

    if (category) {
      await findCategoryThrowError(category);
    }

    if (manufacturer) {
      await findManufacturerThrowError(manufacturer);
    }

    if (!slug) {
      slug = createSlug(`${name}-${randomUUID()}`);
    }

    const productExists = await findUniqueProduct({
      where: { slug },
      select: { id: true }
    });

    if (productExists) {
      throw new APIError("Product already exists with given slug");
    }

    // // GET SELLER SHOP ID IF USER IS SELLER
    // if (user.role === "SELLER") {
    //   const shopExists = await findUniqueShop({
    //     where: { userId: user.id },
    //     select: { id: true }
    //   });

    //   if (!shopExists) {
    //     throw new APIError("Shop doesn't exists", 409);
    //   }

    //   shopId = shopExists.id;
    // } else if (user.role === "ADMIN") {
    //   const adminShop = await findAdminShop();

    //   if (!adminShop) {
    //     throw new APIError("Shop doesn't exists", 409);
    //   }

    //   shopId = adminShop.id;
    // } else if (shopId) {
    //   const shopExists = await findUniqueShop({
    //     where: { id: shopId },
    //     select: { id: true }
    //   });

    //   if (!shopExists) {
    //     throw new APIError("Shop doesn't exists", 409);
    //   }
    // }

    const createdProduct = await createProduct({
      slug,
      price,
      isNew,
      quantity,
      salePrice,
      isFeatured,
      flashDeals,
      isPublished,
      shortDescription,
      sku,
      unit,
      name,
      images,
      seoTitle,
      seoKeywords,
      seoDescription,
      description: sanitizeOutput(description),
      user: { connect: user.id ? { id: user.id } : undefined },
      shop: shopId ? { connect: { id: shopId } } : undefined,
      brand: brand ? { connect: { id: brand } } : undefined,
      category: category ? { connect: { id: category } } : undefined,
      manufacturer: manufacturer ? { connect: { id: manufacturer } } : undefined
    });

    return Response.json(createdProduct, { status: 201 });
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function GET() {
  try {
    const products = await findManyProducts();
    return Response.json(products);
  } catch (error) {
    return handleAPIError(error);
  }
}
