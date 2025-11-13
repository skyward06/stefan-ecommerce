import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import useToast from "hooks/useToast";
import { createManufacturer, updateManufacturer } from "services/manufacturers";
import Manufacturer from "models/Manufacturer.model";

type useManufacturerFormOptions = { manufacturer?: Manufacturer };

export function useManufacturerForm({ manufacturer }: useManufacturerFormOptions) {
  const router = useRouter();
  const { successToast, errorToast } = useToast();

  const validationSchema = z.object({
    name: manufacturer ? z.string().optional() : z.string().nonempty("Name is required!"),
    email: manufacturer
      ? z.string().email("Invalid email address!").optional()
      : z.string().email("Invalid email address!").nonempty("Email is required!"),
    phone: manufacturer
      ? z.string().optional()
      : z.string().nonempty("Phone is required!"),
    country: manufacturer
      ? z.string().optional()
      : z.string().nonempty("Country is required!"),
    website: manufacturer
      ? z.string().url("Invalid website URL!").optional()
      : z.string().url("Invalid website URL!").nonempty("Website is required!")
  });

  const initialValues = {
    name: manufacturer?.name || "",
    email: manufacturer?.email || "",
    phone: manufacturer?.phone || "",
    country: manufacturer?.country || "",
    website: manufacturer?.website || ""
  };

  const methods = useForm({
    defaultValues: initialValues,
    resolver: zodResolver(validationSchema)
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting }
  } = methods;

  const handleSubmitForm = handleSubmit(async (values) => {
    try {
      if (manufacturer) {
        await updateManufacturer(manufacturer.id, values);
        successToast("Manufacturer updated successfully!");
      } else {
        await createManufacturer({
          name: values.name!,
          email: values.email!,
          phone: values.phone!,
          country: values.country!,
          website: values.website!
        });

        successToast("Manufacturer created successfully!");
        reset();
      }

      router.refresh();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "An unknown error occurred";
      errorToast(errorMessage);
    }
  });

  return { methods, isSubmitting, handleSubmitForm };
}
