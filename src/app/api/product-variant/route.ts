import uniq from "lodash/uniq";

import { APIError, handleAPIError } from "lib/errors";
import { checkIsAdmin, checkIsSellerOrAdmin } from "../check-user-role";
import { createVariantValidationSchema } from "./schema";
import { CreateVariantPayload } from "./types";
import {
  transaction,
  findManyVariants,
  findUniqueProduct,
  findManyAttributes,
  findManyAttributeValues
} from "./services";

export async function POST(req: Request) {
  try {
    const [user, body] = await Promise.all([
      checkIsSellerOrAdmin(),
      req.json() as Promise<CreateVariantPayload>
    ]);

    if (!user) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = createVariantValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    const { productId, variants } = validation.data;

    // EXTRACT UNIQUE ATTRIBUTE IDS AND ATTRIBUTE VALUES IDS FROM VARIANTS
    const attributeIds = uniq(variants.flatMap((v) => v.attributeIds));
    const attributeValues = uniq(variants.flatMap((v) => v.attributeValues));

    const [product, attrValues, attributes] = await Promise.all([
      findUniqueProduct(productId),
      findManyAttributeValues(attributeValues),
      findManyAttributes(attributeIds)
    ]);

    if (!product) {
      throw new APIError("Product doesn't exist", 404);
    }

    if (attrValues.length !== attributeValues.length) {
      throw new APIError("Some attribute values are invalid");
    }

    if (attributes.length !== attributeIds.length) {
      throw new APIError("Some attributes are invalid");
    }

    // GENERATE VARIANT NAME FROM ATTRIBUTE VALUES
    const attributeValueMap = new Map(attrValues.map((av) => [av.id, av.value]));
    const generateVariantName = (attributeValues: string[]) => {
      return attributeValues
        .map((id) => attributeValueMap.get(id))
        .join("-")
        .toUpperCase();
    };

    // CREATE VARIANT DATA SHAPE FOR ALL NEW VARIANTS
    const createVariantData = variants.map((variant) => {
      const variantName = generateVariantName(variant.attributeValues);

      return {
        productId,
        sku: variantName,
        name: variantName,
        price: variant.price,
        quantity: variant.quantity,
        attributeIDs: { set: variant.attributeIds },
        attributeValueIDs: { set: variant.attributeValues }
      };
    });

    const newVariants = await transaction(async (tx) => {
      // DELETE EXISTING VARIANTS IF ANY
      await tx.productVariant.deleteMany({ where: { productId } });

      // CREATE ALL NEW VARIANTS
      await tx.productVariant.createMany({ data: createVariantData });

      // UPDATE PRODUCT ATTRIBUTE IDS AND ATTRIBUTE VALUES IDS
      await tx.product.update({
        where: { id: productId },
        data: {
          attributeIDs: { set: attributeIds },
          attributeValueIDs: { set: attributeValues }
        }
      });

      // RETURN NEW VARIANTS
      return await tx.productVariant.findMany({
        where: { productId },
        select: {
          id: true,
          sku: true,
          name: true,
          price: true,
          quantity: true
        }
      });
    });

    return Response.json(newVariants);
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

    const productVariants = await findManyVariants();
    return Response.json(productVariants);
  } catch (error) {
    return handleAPIError(error);
  }
}
