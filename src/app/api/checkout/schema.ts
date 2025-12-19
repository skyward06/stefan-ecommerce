import { z } from "zod";
import { isObjectId } from "lib/validators";

export const orderItem = z.object({
  variantId: z.string().refine(isObjectId, "Invalid variant id!").optional().nullable(),
  id: z
    .string({ required_error: "Item id is required!" })
    .refine(isObjectId, "Invalid item id!"),
  price: z.number({ required_error: "Price is required!" }),
  quantity: z.number({ required_error: "Quantity is required!" }),
  productId: z
    .string({ required_error: "Product id is required!" })
    .refine(isObjectId, "Invalid product id!"),
  product: z.object(
    {
      slug: z.string({ required_error: "Slug is required!" }),
      name: z.string({ required_error: "Name is required!" })
      // thumbnail: z.string({ required_error: "Thumbnail is required!" })
    },
    { required_error: "Product is required in items!" }
  )
});

export const checkoutValidationSchema = z.object({
  address: z
    .string({ required_error: "Address is required!" })
    .refine(isObjectId, "Invalid address id!"),
  total: z.number({ required_error: "Total is required!" }),
  paymentMethod: z
    .enum(["STRIPE", "PAYPAL", "CASH_ON_DELIVERY", "TXC_CRYPTO"])
    .default("TXC_CRYPTO"),
  items: z
    .array(orderItem, { required_error: "Items is required!" })
    .min(1, "At least one item is required!"),
  shippingMethodId: z
    .string({ required_error: "Shipping method id is required!" })
    .refine(isObjectId, "Invalid shipping method id!")
    .optional(),
  shippingRateId: z
    .string({ required_error: "Shipping rate id is required!" })
    .refine(isObjectId, "Invalid shipping rate id!")
    .optional()
});
