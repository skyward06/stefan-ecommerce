import { APIError, handleAPIError } from "lib/errors";
import { IDParams } from "app/api/types";
import { UpdatePayoutPayload } from "../type";
import { updatePayoutValidationSchema } from "../schema";
import {
  getShopById,
  updatePayout,
  getPayoutById,
  updateSellerBalanceById,
  getSellerBalanceByShopId
} from "../services";
import { checkIsAdmin } from "app/api/check-user-role";
import { isObjectId } from "lib/validators";

export async function PATCH(req: Request, { params }: IDParams) {
  try {
    const isAdmin = await checkIsAdmin();
    if (!isAdmin) {
      throw new APIError("Unauthorized Access", 401);
    }

    const { id } = await params;
    const body: UpdatePayoutPayload = await req.json();

    const validation = updatePayoutValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    const { requestAmount, payoutMethod, txnId } = validation.data;

    if (!isObjectId(id)) {
      throw new APIError("Invalid payout ID", 400);
    }

    const payout = await getPayoutById(id);
    if (!payout) {
      throw new APIError("Payout not found", 404);
    }

    const shop = await getShopById(payout.shopId);
    if (!shop) {
      throw new APIError("Shop not found", 404);
    }

    const sellerBalance = await getSellerBalanceByShopId(shop.id);
    if (!sellerBalance) {
      throw new APIError("Seller balance not found", 404);
    }

    if (requestAmount > sellerBalance.availableBalance) {
      throw new APIError("Insufficient balance", 400);
    }

    const updatedPayout = await updatePayout(id, {
      txnId,
      payoutMethod,
      requestAmount,
      status: "COMPLETED"
    });

    await updateSellerBalanceById(sellerBalance.id, requestAmount);

    return Response.json(updatedPayout);
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function GET(_: Request, { params }: IDParams) {
  try {
    const { id } = await params;

    return Response.json({});
  } catch (error) {
    return handleAPIError(error);
  }
}
