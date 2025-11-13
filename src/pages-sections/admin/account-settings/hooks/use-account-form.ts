"use client";

import { useSession } from "next-auth/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import useToast from "hooks/useToast";
import apiClient from "lib/api";
import { AccountFormProps } from "../types";

const validationSchema = z.object({
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  phone: z.string().optional(),
  bio: z.string().optional(),
  dateOfBirth: z.date().nullable().optional()
});

export default function useAccountForm({ user }: AccountFormProps) {
  const { update: updateSession } = useSession();
  const { successToast, errorToast } = useToast();

  const initialValues = {
    bio: user?.bio || "",
    phone: user?.phone || "",
    lastName: user?.lastName || "",
    firstName: user?.firstName || "",
    dateOfBirth: user?.dateOfBirth || null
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

      await updateSession({
        name: `${values.firstName} ${values.lastName}`
      });

      successToast("Account updated successfully!");
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "An unknown error occurred";
      errorToast(errorMessage);
    }
  });

  return { handleFormSubmit, isSubmitting, methods };
}
