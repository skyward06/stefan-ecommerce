import { handleAPIError, APIError } from "lib/errors";
import {
  createManufacturer,
  findManufacturerByEmail,
  getManyManufacturers
} from "./services";
import { checkIsAdmin } from "../check-user-role";
import { manufacturerValidationSchema } from "./schema";
import { ManufacturerPayload } from "./type";

export async function POST(req: Request) {
  try {
    const [user, body] = await Promise.all([
      checkIsAdmin(),
      req.json() as Promise<ManufacturerPayload>
    ]);

    if (!user) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = manufacturerValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    let { name, country, email, phone, website } = validation.data;

    if (email) {
      const findManufacturer = await findManufacturerByEmail({ email });
      if (findManufacturer) {
        throw new APIError("Manufacturer already exists with this email", 409);
      }
    }

    const createdManufacturer = await createManufacturer({
      email,
      website,
      name,
      phone,
      country
    });
    return Response.json(createdManufacturer);
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function GET() {
  try {
    const user = await checkIsAdmin();
    if (!user) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const manufacturers = await getManyManufacturers();

    return Response.json(manufacturers);
  } catch (error) {
    return handleAPIError(error);
  }
}
