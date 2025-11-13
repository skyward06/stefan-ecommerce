import { isObjectId } from "lib/validators";
import { APIError, handleAPIError } from "lib/errors";
import { checkIsSellerOrAdmin } from "app/api/check-user-role";
import { IDParams } from "app/api/types";
import { updateVariantValidationSchema } from "../schema";
import { UpdateVariantPayload } from "../types";
import {
  deleteOneVariant,
  updateOneVariant,
  findUniqueVariant,
  findUniqueVariantBySku
} from "../services";

export async function PATCH(req: Request, { params }: IDParams) {
  try {
    const { id } = await params;

    if (!isObjectId(id)) {
      throw new APIError("Params ID must be a valid MongoDB ObjectId");
    }

    const [user, body] = await Promise.all([
      checkIsSellerOrAdmin(),
      req.json() as Promise<UpdateVariantPayload>
    ]);

    if (!user) {
      throw new APIError("Unauthorized Access!", 401);
    }

    // VALIDATE BODY VALUES
    const validation = updateVariantValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    const { price, quantity, sku } = validation.data;

    const findVariant = await findUniqueVariant({
      where: { id },
      select: { id: true, productId: true }
    });

    if (!findVariant) {
      throw new APIError("Variant doesn't exist with given id");
    }

    if (sku) {
      const skuExists = await findUniqueVariantBySku({
        sku,
        variantId: findVariant.id,
        productId: findVariant.productId
      });

      if (skuExists) {
        throw new APIError("Variant with given sku already exists");
      }
    }

    const updatedVariant = await updateOneVariant({
      id,
      data: { price, quantity, sku }
    });

    return Response.json(updatedVariant);
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function GET(_: Request, { params }: IDParams) {
  try {
    const { id } = await params;

    if (!isObjectId(id)) {
      throw new APIError("Params ID must be a valid MongoDB ObjectId");
    }

    const productVariant = await findUniqueVariant({
      where: { id },
      select: {
        id: true,
        name: true,
        price: true,
        quantity: true,
        productId: true,
        attributeIDs: true,
        attributeValueIDs: true
      }
    });

    if (!productVariant) {
      throw new APIError("Variant doesn't exists");
    }

    return Response.json(productVariant);
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function DELETE(_: Request, { params }: IDParams) {
  try {
    const { id } = await params;

    if (!isObjectId(id)) {
      throw new APIError("Params ID must be a valid MongoDB ObjectId");
    }

    const [user, productVariant] = await Promise.all([
      checkIsSellerOrAdmin(),
      findUniqueVariant({ where: { id }, select: { id: true } })
    ]);

    if (!user) {
      throw new APIError("Unauthorized Access!", 401);
    }

    if (!productVariant) {
      throw new APIError("Variant doesn't exists", 404);
    }

    await deleteOneVariant(id);
    return Response.json({ message: "Variant deleted successfully" });
  } catch (error) {
    return handleAPIError(error);
  }
}
