import { APIError, handleAPIError } from "lib/errors";
import { checkUserLoggedIn } from "../check-user-role";
import { checkoutValidationSchema } from "./schema";
import { OrderService } from "./order";
import { PaymentMethod } from "@prisma/client";

export async function POST(req: Request) {
  try {
    const user = await checkUserLoggedIn();
    if (!user) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const body = await req.json();
    const validation = checkoutValidationSchema.safeParse(body);

    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    const {
      items,
      total,
      address,
      shippingRateId,
      shippingMethodId,
      paymentMethod = PaymentMethod.TXC_CRYPTO
    } = validation.data;

    const orderService = new OrderService();

    const result = await orderService.createOrder({
      items,
      paymentMethod,
      userId: user.id!,
      customerEmail: user.email!,
      deliveryAddressId: address,
      shippingRateId: shippingRateId!,
      shippingMethodId: shippingMethodId!,
      metadata: { total }
    });

    return Response.json({ url: result.payment.sessionUrl });
  } catch (error) {
    return handleAPIError(error);
  }
}
