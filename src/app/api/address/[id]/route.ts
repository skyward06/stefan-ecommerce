import { APIError, handleAPIError } from "lib/errors";
import { validateRequest } from "./functions";
import {
  deleteAddress,
  updateAddress,
  findCountryById,
  findCityByIdAndStateId,
  findStateByIdAndCountryId
} from "../services";
import { updateValidationSchema } from "../schema";
import { IDParams } from "app/api/types";
import { UpdatePayload } from "../types";

export async function PATCH(req: Request, { params }: IDParams) {
  try {
    const { id } = await params;

    const { address } = await validateRequest(id);

    const body: UpdatePayload = await req.json();
    const validation = updateValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    const { name, phone, addressLine } = validation.data;

    const countryId = validation.data.countryId || address.countryId;
    const stateId = validation.data.stateId || address.stateId;
    const cityId = validation.data.cityId || address.cityId;

    const [country, state, city] = await Promise.all([
      findCountryById(countryId!),
      findStateByIdAndCountryId(stateId!, countryId!),
      findCityByIdAndStateId(cityId!, stateId!)
    ]);

    if (!country || !state || !city) {
      throw new APIError("Invalid country, state or city", 400);
    }

    const updatedAddress = await updateAddress({
      id,
      name,
      phone,
      cityId,
      stateId,
      countryId,
      addressLine
    });

    return Response.json(updatedAddress);
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function GET(_: Request, { params }: IDParams) {
  try {
    const { id } = await params;
    const { address } = await validateRequest(id);

    return Response.json(address);
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function DELETE(_: Request, { params }: IDParams) {
  try {
    const { id } = await params;

    await validateRequest(id);

    await deleteAddress(id);

    return Response.json({ message: "Address deleted Successfully!" });
  } catch (error) {
    return handleAPIError(error);
  }
}
