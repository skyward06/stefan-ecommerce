import { APIError, handleAPIError } from "lib/errors";
import { comparePassword, hashPassword } from "lib/password";
import { checkUserLoggedIn } from "app/api/check-user-role";
import { findUserById, updateUser } from "../services";
import { changePasswordValidationSchema } from "../schema";

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const currentUser = await checkUserLoggedIn();

    if (!currentUser) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = changePasswordValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    const userId = currentUser.id!;
    const { newPassword, currentPassword } = validation.data;

    const user = await findUserById(userId, { id: true, password: true });
    if (!user) {
      throw new APIError("User doesn't exists", 404);
    }

    const isPasswordValid = await comparePassword(currentPassword, user.password!);
    if (!isPasswordValid) {
      throw new APIError("Invalid current password!");
    }

    const hashedPassword = await hashPassword(newPassword);

    await updateUser(userId, { password: hashedPassword });

    return Response.json({ message: "Password updated successfully!" });
  } catch (error) {
    return handleAPIError(error);
  }
}
