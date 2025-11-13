import { signIn } from "next-auth/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import useToast from "hooks/useToast";
import { appConfig } from "utils/config";
import { registerShop } from "services/shops";

const initialValues = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  re_password: "",
  shopName: "",
  shopAddress: ""
};

const validationSchema = z
  .object({
    shopName: z.string().trim().nonempty("Shop Name is required!"),
    shopAddress: z.string().trim().nonempty("Shop Address is required!"),
    firstName: z.string().trim().nonempty("First Name is required!"),
    lastName: z.string().trim().nonempty("Last Name is required!"),
    email: z
      .string()
      .trim()
      .email("Invalid Email Address")
      .nonempty("Email is required!"),
    password: z
      .string()
      .trim()
      .min(6, "Password min 6 characters length")
      .nonempty("Password is required!"),
    re_password: z
      .string()
      .trim()
      .min(6, "Password min 6 characters length")
      .nonempty("Password is required!")

    // agreement: z.boolean({ message: "You have to agree with our Terms and Conditions!" })
  })
  .refine((data) => data.password === data.re_password, {
    message: "Passwords doesn't match",
    path: ["re_password"]
  });

export default function useSellerRegister() {
  const { successToast, errorToast } = useToast();

  const methods = useForm({
    defaultValues: initialValues,
    resolver: zodResolver(validationSchema)
  });

  const {
    handleSubmit,
    formState: { isSubmitting }
  } = methods;

  const handleSubmitForm = handleSubmit(async (values) => {
    try {
      await registerShop({
        email: values.email,
        lastName: values.lastName,
        password: values.password,
        shopName: values.shopName,
        firstName: values.firstName,
        shopAddress: values.shopAddress
      });

      await signIn("credentials", {
        email: values.email,
        password: values.password,
        redirectTo: appConfig.auth.afterLogin
      });

      successToast("Shop registered successfully");
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "An unknown error occurred";
      errorToast(errorMessage);
    }
  });

  return { methods, handleSubmitForm, isSubmitting };
}
