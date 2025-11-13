import { APIError } from "lib/errors";
import { isObjectId } from "lib/validators";
import { findOneAddress } from "../services";
import { checkUserLoggedIn } from "app/api/check-user-role";

export async function validateRequest(id: string) {
  if (!isObjectId(id)) {
    throw new APIError("Params ID must be a valid ObjectId");
  }

  const user = await checkUserLoggedIn();
  if (!user || !user.id) {
    throw new APIError("Unauthorized Access!", 401);
  }

  const address = await findOneAddress({ id, userId: user.id });
  if (!address) {
    throw new APIError("Address does not exist", 404);
  }

  return { user, address };
}
