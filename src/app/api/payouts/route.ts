import { APIError, handleAPIError } from "lib/errors";
import { checkIsAdmin, checkIsSellerOrAdmin } from "../check-user-role";
import { getShopByUserId, createPayout, getAllPayouts } from "./services";
import { payoutValidationSchema } from "./schema";
import { PayoutPayload } from "./type";
import { sanitizeOutput } from "lib/validators";

export async function POST(req: Request) {
  try {
    const [user, body] = await Promise.all([
      checkIsSellerOrAdmin(),
      req.json() as Promise<PayoutPayload>
    ]);

    if (!user) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = payoutValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    const { amount, message } = validation.data;

    const shop = await getShopByUserId(user.id!);
    if (!shop) {
      throw new APIError("Shop not found!", 404);
    }

    await createPayout({
      amount,
      shopId: shop.id,
      message: message ? sanitizeOutput(message) : undefined
    });

    return Response.json({ message: "Payout created successfully!" }, { status: 201 });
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

    const payouts = await getAllPayouts();
    return Response.json(payouts);
  } catch (error) {
    return handleAPIError(error);
  }
}
