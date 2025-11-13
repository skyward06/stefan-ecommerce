import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import useToast from "hooks/useToast";
import apiClient from "lib/api";

const validationSchema = z
  .object({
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
    confirmPassword: z
      .string()
      .trim()
      .min(6, "Password min 6 characters length")
      .nonempty("Confirm Password is required!"),
    role: z.enum(["ADMIN", "SELLER", "CUSTOMER"]).optional()
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Password and Confirm Password do not match"
  });

type FormValues = z.infer<typeof validationSchema>;

const initialValues: FormValues = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  role: "CUSTOMER",
  confirmPassword: ""
};

export function useUserForm() {
  const router = useRouter();
  const { successToast, errorToast } = useToast();

  const methods = useForm<FormValues>({
    defaultValues: initialValues,
    resolver: zodResolver(validationSchema)
  });

  const {
    reset,
    setValue,
    handleSubmit,
    formState: { isSubmitting }
  } = methods;

  const handleSubmitForm = handleSubmit(async (values) => {
    try {
      await apiClient.post("/users", values);
      successToast("User created successfully");
      reset();
      router.push("/admin/users");
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "An unknown error occurred";
      errorToast(errorMessage);
    }
  });

  return {
    methods,
    isSubmitting,
    setValue,
    handleSubmitForm
  };
}
