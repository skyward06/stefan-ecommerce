import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import useToast from "hooks/useToast";
import apiClient from "lib/api";
import User from "models/User.model";
import { updateUser } from "services/users";

const getValidationSchema = (isEditing: boolean) =>
  z
    .object({
      firstName: z.string().trim().nonempty("First Name is required!"),
      lastName: z.string().trim().nonempty("Last Name is required!"),
      email: z
        .string()
        .trim()
        .email("Invalid Email Address")
        .nonempty("Email is required!"),
      password: isEditing
        ? z.string().trim().optional()
        : z
            .string()
            .trim()
            .min(6, "Password min 6 characters length")
            .nonempty("Password is required!"),
      confirmPassword: isEditing
        ? z.string().trim().optional()
        : z
            .string()
            .trim()
            .min(6, "Password min 6 characters length")
            .nonempty("Confirm Password is required!"),
      role: z.enum(["ADMIN", "SELLER", "CUSTOMER"]).optional()
    })
    .refine(
      (data) => {
        // If editing and both are empty, skip validation
        if (isEditing && !data.password && !data.confirmPassword) {
          return true;
        }
        // If password is provided, validate min length
        if (data.password && data.password.length < 6) {
          return false;
        }
        return data.password === data.confirmPassword;
      },
      {
        path: ["confirmPassword"],
        message: "Password and Confirm Password do not match"
      }
    );

type FormValues = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  role?: "ADMIN" | "SELLER" | "CUSTOMER";
};

interface Props {
  user?: User;
}

export function useUserForm({ user }: Props) {
  const router = useRouter();
  const { successToast, errorToast } = useToast();

  const defaultValues: FormValues = {
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    email: user?.email || "",
    password: "",
    role: user?.role || "CUSTOMER",
    confirmPassword: ""
  };

  const isEditing = !!user;

  const methods = useForm<FormValues>({
    defaultValues,
    resolver: zodResolver(getValidationSchema(isEditing)) as any
  });

  const {
    reset,
    setValue,
    handleSubmit,
    formState: { isSubmitting }
  } = methods;

  const handleSubmitForm = handleSubmit(async (formData) => {
    const { password, confirmPassword, ...values } = formData;
    try {
      if (user) {
        // Include password only if provided
        const updateData = password ? { ...values, password } : values;
        await updateUser(user.id, updateData as Parameters<typeof updateUser>[1]);
        successToast("User updated successfully");
      } else {
        await apiClient.post("/users", { ...values, password });
        successToast("User created successfully");
      }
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
