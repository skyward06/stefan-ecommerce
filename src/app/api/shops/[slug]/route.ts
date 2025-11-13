import { isValidSlug } from "lib/validators";
import { APIError, handleAPIError } from "lib/errors";
import { findShopBySlug, updateShop, deleteShop } from "../services";
import { checkIsAdmin, checkIsSellerOrAdmin } from "app/api/check-user-role";
import { updateShopSchema } from "../schema";
import { UpdateShopBody } from "../types";
import { SlugParams } from "app/api/types";

export async function PATCH(req: Request, { params }: SlugParams) {
  try {
    const { slug } = await params;

    if (!isValidSlug(slug)) {
      throw new APIError("Invalid slug");
    }

    const [user, body] = await Promise.all([
      checkIsSellerOrAdmin(),
      req.json() as Promise<UpdateShopBody>
    ]);

    if (!user) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = updateShopSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    const {
      name,
      logo,
      phone,
      status,
      address,
      coverImage,
      youtubeUrl,
      twitterUrl,
      facebookUrl,
      instagramUrl,
      seoTitle,
      seoDescription,
      seoKeywords
    } = validation.data;

    const shopExist = await findShopBySlug(slug, {
      logo: true,
      coverImage: true
    });

    if (!shopExist) {
      throw new APIError("Shop doesn't exist with given name", 400);
    }

    await updateShop(slug, {
      logo: logo,
      name: name,
      phone: phone,
      status: status,
      address: address,
      coverImage: coverImage,
      twitterUrl: twitterUrl,
      youtubeUrl: youtubeUrl,
      facebookUrl: facebookUrl,
      instagramUrl: instagramUrl,
      seoTitle: seoTitle,
      seoDescription: seoDescription,
      seoKeywords: seoKeywords
    });

    return Response.json({ message: "Shop updated successfully" });
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function GET(_: Request, { params }: SlugParams) {
  try {
    const { slug } = await params;
    if (!isValidSlug(slug)) {
      throw new APIError("Invalid slug");
    }

    const shop = await findShopBySlug(slug);
    if (!shop) {
      throw new APIError("Shop doesn't exist", 404);
    }

    return Response.json(shop);
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function DELETE(_: Request, { params }: SlugParams) {
  try {
    const { slug } = await params;

    if (!isValidSlug(slug)) {
      throw new APIError("Invalid slug");
    }

    const [isAdmin, shop] = await Promise.all([
      checkIsAdmin(),
      findShopBySlug(slug, { logo: true, coverImage: true })
    ]);

    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    if (!shop) {
      throw new APIError("Shop doesn't exist", 404);
    }

    await deleteShop(slug);

    return Response.json({ message: "Shop deleted successfully" });
  } catch (error) {
    return handleAPIError(error);
  }
}
