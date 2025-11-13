import { APIError, handleAPIError } from "lib/errors";
import { checkIsAdmin } from "../check-user-role";
import { getCountryByName, createCountry, getCountries } from "./services";
import { countryValidationSchema } from "./schema";

export async function POST(req: Request) {
  try {
    const [isAdmin, body] = await Promise.all([checkIsAdmin(), req.json()]);

    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = countryValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    const { name, code } = validation.data;

    const country = await getCountryByName(name);
    if (country) {
      throw new APIError("Country already exists", 404);
    }

    await createCountry({ name, code });

    return Response.json({ message: "Country created successfully!" }, { status: 201 });
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function GET() {
  try {
    const countries = await getCountries();
    return Response.json(countries);
  } catch (error) {
    return handleAPIError(error);
  }
}
