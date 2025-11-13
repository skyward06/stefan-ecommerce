"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import useToast from "hooks/useToast";
import { createAddress, updateAddress } from "services/address";
import Address from "models/Address.model";

const validationSchema = z.object({
  name: z
    .string()
    .min(3, "Name must be at least 3 characters")
    .nonempty("Name is required!"),
  phone: z.string().nonempty("Phone is required!"),
  stateId: z.string().nonempty("State is required!"),
  cityId: z.string().nonempty("City is required!"),
  countryId: z.string().nonempty("Country is required"),
  addressLine: z.string().nonempty("Address is required!")
});

interface UseAddressFormOptions {
  address?: Address;
  onClose?: () => void;
}

export function useAddressForm({ address, onClose }: UseAddressFormOptions) {
  const router = useRouter();
  const { successToast, errorToast } = useToast();

  const initialValues = {
    name: address?.name || "",
    phone: address?.phone || "",
    cityId: address?.city.id || "",
    stateId: address?.state.id || "",
    countryId: address?.country.id || "",
    addressLine: address?.addressLine || ""
  };

  const methods = useForm({
    defaultValues: initialValues,
    resolver: zodResolver(validationSchema)
  });

  const {
    handleSubmit,
    formState: { isSubmitting }
  } = methods;

  const handleFormSubmit = handleSubmit(async (values) => {
    try {
      if (address) {
        await updateAddress(address.id, values);
        successToast("Address updated successfully!");
        router.refresh();

        // Close modal if onClose is provided
        onClose?.();
      } else {
        await createAddress(values);
        successToast("Address created successfully!");

        // Close modal if onClose is provided
        if (onClose) {
          onClose();
          router.refresh();
        } else {
          router.push("/dashboard/address");
        }
      }
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "An unknown error occurred";
      errorToast(errorMessage);
    }
  });

  return {
    methods,
    isSubmitting,
    handleFormSubmit
  };
}
