import { hashPassword } from "lib/password";
import { APIError, handleAPIError } from "lib/errors";
import { resetPasswordSchema } from "./schema";
import { ResetPasswordBody } from "./types";
import {
  deletePasswordResetToken,
  findUser,
  getPasswordResetToken,
  updateUserPassword
} from "./services";

export async function POST(req: Request) {
  try {
    const body: ResetPasswordBody = await req.json();
    const validation = resetPasswordSchema.safeParse(body);

    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message, 400);
    }

    const { token, password } = validation.data;

    const passwordReset = await getPasswordResetToken(token);
    if (!passwordReset) {
      throw new APIError("Invalid or expired reset token", 400);
    }

    const hashedPassword = await hashPassword(password);

    const user = await findUser(passwordReset.user.id);

    if (!user) {
      throw new APIError("User not found", 400);
    }

    await Promise.all([
      updateUserPassword(user.id, hashedPassword),
      deletePasswordResetToken(user.id)
    ]);

    return Response.json({ message: "Password has been reset successfully" });
  } catch (error) {
    return handleAPIError(error);
  }
}
