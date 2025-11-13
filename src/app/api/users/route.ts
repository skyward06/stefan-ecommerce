import { NextRequest } from "next/server";
import bcryptjs from "bcryptjs";

import { APIError, handleAPIError } from "lib/errors";
import { checkIsAdmin } from "../check-user-role";
import { userValidationSchema } from "./schema";
import { CreateUserPayload } from "./types";
import { createUser, findUserByEmail, getAllUsers } from "./services";

export async function POST(req: Request) {
  try {
    const [isAdmin, body] = await Promise.all([
      checkIsAdmin(),
      req.json() as Promise<CreateUserPayload>
    ]);

    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = userValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    const {
      bio,
      phone,
      lastName,
      firstName,
      password,
      email,
      role,
      image,
      lastLogin,
      dateOfBirth,
      emailVerified
    } = validation.data;

    const findUser = await findUserByEmail(email);

    if (findUser) {
      throw new APIError("User already exist with this email");
    }

    const hashPassword = await bcryptjs.hash(password, 10);

    await createUser({
      bio,
      phone,
      lastName,
      firstName,
      role,
      image,
      email,
      lastLogin,
      dateOfBirth,
      emailVerified,
      password: hashPassword
    });

    return Response.json({ message: "User Created Successfully" }, { status: 201 });
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function GET(req: NextRequest) {
  try {
    const isAdmin = await checkIsAdmin();
    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const role = req.nextUrl.searchParams.get("role");

    const users = await getAllUsers({
      ...(role === "seller" && { role: "SELLER" }),
      ...(role === "customer" && { role: "CUSTOMER" })
    });

    return Response.json(users);
  } catch (error) {
    return handleAPIError(error);
  }
}
