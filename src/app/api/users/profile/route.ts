import { APIError, handleAPIError } from "lib/errors";
import { findUserById, updateUser } from "../services";
import { checkUserLoggedIn } from "app/api/check-user-role";
import { profileUpdateValidationSchema } from "../schema";
import { UpdateProfilePayload } from "../types";

export async function PATCH(req: Request) {
  try {
    const [user, body] = await Promise.all([
      checkUserLoggedIn(),
      req.json() as Promise<UpdateProfilePayload>
    ]);

    if (!user) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = profileUpdateValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message, 400);
    }

    const findUser = await findUserById(user.id!, { id: true });
    if (!findUser) {
      throw new APIError("Profile doesn't exist", 404);
    }

    const { bio, phone, lastName, firstName, image, dateOfBirth } = validation.data;

    await updateUser(user.id!, {
      bio,
      phone,
      image,
      lastName,
      firstName,
      dateOfBirth
    });

    return Response.json({ message: "Profile updated successfully" });
  } catch (error) {
    return handleAPIError(error);
  }
}
