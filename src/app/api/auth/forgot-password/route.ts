import { sendPasswordResetEmail } from "lib/mailer";
import { APIError, handleAPIError } from "lib/errors";
import { forgotPasswordSchema } from "./schema";
import { ForgotPasswordBody } from "./types";
import { createResetToken, getUserByEmail, updateOrCreateResetToken } from "./services";

export async function POST(req: Request) {
  try {
    const body: ForgotPasswordBody = await req.json();

    const validation = forgotPasswordSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    const { email } = validation.data;

    const user = await getUserByEmail(email);

    if (!user) {
      return Response.json({
        message: "If your email is registered, you will receive a password reset link"
      });
    }

    const { token, expires } = createResetToken();

    const [emailResult] = await Promise.all([
      sendPasswordResetEmail({
        token,
        to: user.email,
        name: `${user.firstName} ${user.lastName}`
      }),
      updateOrCreateResetToken(user.id, token, expires)
    ]);

    if (!emailResult.success) {
      console.error("Failed to send password reset email:", emailResult.error);
    }

    return Response.json(
      { message: "If your email is registered, you will receive a password reset link" },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate",
          Pragma: "no-cache"
        }
      }
    );
  } catch (error) {
    return handleAPIError(error);
  }
}
