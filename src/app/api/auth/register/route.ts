import prisma from "lib/prisma";
import { hashPassword } from "lib/password";
import { APIError, handleAPIError } from "lib/errors";
import { registerUserSchema } from "./schema";
import { RegisterUserBody } from "./types";

export async function POST(req: Request) {
  try {
    const body: RegisterUserBody = await req.json();
    const validation = registerUserSchema.safeParse(body);

    if (!validation.success) {
      const errors = validation.error.issues.map((issue) => issue.message);
      throw new APIError(errors[0], 400);
    }

    const { password, email, firstName, lastName } = validation.data;

    const user = await prisma.user.findUnique({
      where: { email },
      select: { id: true }
    });

    if (user) {
      throw new APIError("User already registered with given email", 400);
    }

    const hashedPassword = await hashPassword(password);

    await prisma.user.create({
      data: {
        email,
        lastName,
        firstName,
        password: hashedPassword
      }
    });

    return Response.json({ message: "User created successfully" }, { status: 201 });
  } catch (error) {
    return handleAPIError(error);
  }
}
