import { isObjectId } from "lib/validators";
import { APIError, handleAPIError } from "lib/errors";
import { deleteUser, findUserById, updateUser } from "../services";
import { userUpdateValidationSchema } from "../schema";
import { checkIsAdmin } from "app/api/check-user-role";
import { IDParams } from "app/api/types";
import { UpdateUserPayload } from "../types";

export async function PATCH(req: Request, { params }: IDParams) {
  try {
    const { id } = await params;

    if (!isObjectId(id)) {
      throw new APIError("Params ID is not valid");
    }

    const [isAdmin, body] = await Promise.all([
      checkIsAdmin(),
      req.json() as Promise<UpdateUserPayload>
    ]);

    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = userUpdateValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    const findUser = await findUserById(id, { id: true });
    if (!findUser) {
      throw new APIError("User doesn't exists", 404);
    }

    const {
      bio,
      phone,
      lastName,
      firstName,
      role,
      image,
      lastLogin,
      isVerified,
      dateOfBirth,
      emailVerified
    } = validation.data;

    await updateUser(id, {
      bio,
      phone,
      lastName,
      firstName,
      role,
      image,
      lastLogin,
      isVerified,
      dateOfBirth,
      emailVerified
    });

    return Response.json({ message: "User Updated Successfully" });
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function GET(_: Request, { params }: IDParams) {
  try {
    const { id } = await params;

    if (!isObjectId(id)) {
      throw new APIError("Params ID is not valid");
    }

    const isAdmin = await checkIsAdmin();
    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const user = await findUserById(id, {
      id: true,
      bio: true,
      role: true,
      email: true,
      image: true,
      phone: true,
      lastName: true,
      firstName: true,
      isVerified: true,
      dateOfBirth: true
    });

    if (!user) {
      throw new APIError("User doesn't exist", 404);
    }

    return Response.json(user);
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function DELETE(_: Request, { params }: IDParams) {
  try {
    const { id } = await params;

    if (!isObjectId(id)) {
      throw new APIError("Params ID is not valid");
    }

    const [isAdmin, user] = await Promise.all([
      checkIsAdmin(),
      findUserById(id, { id: true })
    ]);

    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    if (!user) {
      throw new APIError("User doesn't exists", 404);
    }

    await deleteUser(id);

    return Response.json({ message: "User deleted successfully" });
  } catch (error) {
    return handleAPIError(error);
  }
}
