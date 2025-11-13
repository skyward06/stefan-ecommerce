import { OrderStatus } from "@prisma/client";
import { z } from "zod";

const orderItem = z.object({
  id: z.string({ required_error: "Product Id is required!" }),
  qty: z.number({ required_error: "Quantity is required" }),
  price: z.number({ required_error: "Price is required" }),
  variantId: z.string().optional(),
  imgUrl: z.string().optional(),
  slug: z.string().optional()
});

export const orderValidationSchema = z.object({
  address: z.string({ required_error: "Address is required!" }),
  nonce: z.string({ required_error: "Nonce is required!" }),
  items: z.array(orderItem, { required_error: "Items are required" }),
  totalAmount: z.number({ required_error: "Total amount is required" })
});

export const updateOrderValidationSchema = z.object({
  status: z.enum(
    [
      OrderStatus.CANCELLED,
      OrderStatus.COMPLETE,
      OrderStatus.DELIVERED,
      OrderStatus.PENDING,
      OrderStatus.PROCESSING,
      OrderStatus.SHIPPED,
      OrderStatus.OUT_FOR_DELIVERY,
      OrderStatus.RETURNED,
      OrderStatus.REFUNDED
    ],
    {
      invalid_type_error: "Invalid status type",
      required_error: "Status is required"
    }
  )
});
