import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import useToast from "hooks/useToast";
import User from "models/User.model";
import apiClient from "lib/api";

const validationSchema = z.object({
  firstName: z.string().nonempty("First name is required"),
  lastName: z.string().nonempty("Last name is required"),
  phone: z.string().nonempty("Contact is required"),
  dateOfBirth: z.date().nullable().optional(),
  bio: z.string().optional()
});

export default function useProfileForm({ user }: { user?: User }) {
  const router = useRouter();
  const { successToast, errorToast } = useToast();

  const initialValues = {
    bio: user?.bio || "",
    phone: user?.phone || "",
    lastName: user?.lastName || "",
    firstName: user?.firstName || "",
    dateOfBirth: user?.dateOfBirth ? new Date(user.dateOfBirth) : null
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
      await apiClient.patch("/users/profile", {
        bio: values.bio,
        phone: values.phone,
        lastName: values.lastName,
        firstName: values.firstName,
        dateOfBirth: values.dateOfBirth
      });

      successToast("Profile updated successfully!");
      router.refresh();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "An unknown error occurred";
      errorToast(errorMessage);
    }
  });

  return { handleFormSubmit, methods, isSubmitting };
}
