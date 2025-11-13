import { APIError, handleAPIError } from "lib/errors";
import { isObjectId } from "lib/validators";
import {
  getStatesByIds,
  getCitiesByIds,
  getCountriesByIds,
  updateShippingZone,
  deleteShippingZone,
  getShippingZoneById,
  getShippingMethodsByIds
} from "../services";
import { checkIsAdmin } from "app/api/check-user-role";
import { updateShippingZoneValidationSchema } from "../schema";
import { IDParams } from "app/api/types";
import { UpdateShippingZonePayload } from "../type";

export async function PATCH(req: Request, { params }: IDParams) {
  try {
    const { id } = await params;

    if (!isObjectId(id)) {
      throw new APIError("Invalid shipping zone id");
    }

    const [isAdmin, body] = await Promise.all([
      checkIsAdmin(),
      req.json() as Promise<UpdateShippingZonePayload>
    ]);

    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const validation = updateShippingZoneValidationSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    const { name, cityIds, stateIds, countryIds, shippingMethodIds } = validation.data;

    const shippingZone = await getShippingZoneById(id);
    if (!shippingZone) {
      throw new APIError("Shipping zone doesn't exist", 404);
    }

    // Verifying all country ids are valid
    if (countryIds && countryIds.length > 0) {
      const countries = await getCountriesByIds(countryIds);

      if (countries.length !== countryIds.length) {
        throw new APIError("Invalid country ids", 404);
      }
    }

    // Verifying all state ids are valid
    if (stateIds && stateIds.length > 0) {
      const states = await getStatesByIds(stateIds);

      if (states.length !== stateIds.length) {
        throw new APIError("Invalid state ids", 404);
      }

      // If countries are selected, verify that all states belong to those countries
      if (countryIds && countryIds.length > 0) {
        const invalidStates = states.filter(
          (state) => !countryIds.includes(state.countryId)
        );

        if (invalidStates.length > 0) {
          const invalidStateNames = invalidStates.map((state) => state.name).join(", ");
          throw new APIError(
            `The following states do not belong to the selected countries: ${invalidStateNames}`,
            400
          );
        }
      } else {
        const invalidStates = states.filter(
          (state) => !shippingZone.countryIds.includes(state.countryId)
        );

        if (invalidStates.length > 0) {
          const invalidStateNames = invalidStates.map((state) => state.name).join(", ");
          throw new APIError(
            `The following states do not belong to the selected countries: ${invalidStateNames}`,
            400
          );
        }
      }
    }

    // Verifying all city ids are valid
    if (cityIds && cityIds.length > 0) {
      const cities = await getCitiesByIds(cityIds);

      if (cities.length !== cityIds.length) {
        throw new APIError("Invalid city ids", 404);
      }

      // If states are selected, verify that all cities belong to those states
      if (stateIds && stateIds.length > 0) {
        const invalidCities = cities.filter((city) => !stateIds.includes(city.stateId));

        if (invalidCities.length > 0) {
          const invalidCityNames = invalidCities.map((city) => city.name).join(", ");
          throw new APIError(
            `The following cities do not belong to the selected states: ${invalidCityNames}`,
            400
          );
        }
      } else {
        const invalidCities = cities.filter(
          (city) => !shippingZone.stateIds.includes(city.stateId)
        );

        if (invalidCities.length > 0) {
          const invalidCityNames = invalidCities.map((city) => city.name).join(", ");
          throw new APIError(
            `The following cities do not belong to the selected states: ${invalidCityNames}`,
            400
          );
        }
      }
    }

    // Verifying all shipping method ids are valid
    if (shippingMethodIds && shippingMethodIds.length > 0) {
      const shippingMethods = await getShippingMethodsByIds(shippingMethodIds);

      if (shippingMethods.length !== shippingMethodIds.length) {
        throw new APIError("Invalid shipping method ids", 404);
      }
    }

    await updateShippingZone({
      id,
      name,
      cityIds,
      stateIds,
      countryIds,
      shippingMethodIds
    });

    return Response.json(
      { message: "Shipping zone updated successfully!" },
      { status: 201 }
    );
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function DELETE(_: Request, { params }: IDParams) {
  try {
    const { id } = await params;

    if (!isObjectId(id)) {
      throw new APIError("Invalid shipping zone id");
    }

    const isAdmin = await checkIsAdmin();
    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const shippingZone = await getShippingZoneById(id);
    if (!shippingZone) {
      throw new APIError("Shipping zone doesn't exist", 404);
    }

    await deleteShippingZone(id);

    return Response.json({ message: "Shipping zone deleted successfully" });
  } catch (error) {
    return handleAPIError(error);
  }
}
