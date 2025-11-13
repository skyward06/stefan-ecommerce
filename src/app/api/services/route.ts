import { APIError, handleAPIError } from "lib/errors";
import { createService, getAllServices } from "./services";
import { checkIsAdmin } from "../check-user-role";
import { serviceValidationSchema } from "./schema";
import { ServicePayload } from "./types";

export async function POST(req: Request) {
  try {
    const [isAdmin, body] = await Promise.all([
      checkIsAdmin(),
      req.json() as Promise<ServicePayload>
    ]);

    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = serviceValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    const { icon, title, description } = validation.data;

    await createService({ icon, title, description });

    return Response.json({ message: "Service created successfully!" }, { status: 201 });
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function GET() {
  try {
    const services = await getAllServices();
    return Response.json(services);
  } catch (error) {
    return handleAPIError(error);
  }
}
