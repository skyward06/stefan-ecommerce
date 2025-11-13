import { useSearchParams } from "next/navigation";
import { signIn, useSession } from "next-auth/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import useToast from "hooks/useToast";
import { appConfig } from "utils/config";

const dashboardRoutes = {
  CUSTOMER: "/",
  ADMIN: "/admin/dashboard",
  SELLER: "/vendor/dashboard"
};

const initialValues = {
  email: "admin@example.com",
  password: "Admin123"
};

const validationSchema = z.object({
  password: z.string().trim().nonempty("Password min 6 characters length").max(20),
  email: z.string().trim().email("Invalid Email Address").nonempty("Email is required!")
});

export default function useLogin() {
  const session = useSession();
  const searchParams = useSearchParams();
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
      const { error, url, code } = await signIn("credentials", {
        redirect: false,
        email: values.email,
        password: values.password,
        redirectTo: searchParams.get("callbackUrl") ?? appConfig.auth.afterLogin
      });

      if (error) {
        const message =
          error === "CredentialsSignin" || code === "custom-error"
            ? "Invalid username or password"
            : "An unexpected error occurred. Please try again later.";

        errorToast(message);
        return;
      }

      successToast("Logged In Successfully!");

      const data = await session.update();

      if (data?.user) {
        const { pathname } = new URL(url!);
        const redirectTo =
          pathname === "/" && data.user ? dashboardRoutes[data.user.role!] : pathname;

        window.location.href = redirectTo;
      } else {
        window.location.href = dashboardRoutes.CUSTOMER;
      }
    } catch (error) {
      errorToast("An unexpected error occurred. Please try again later.");
    }
  });

  return { handleSubmitForm, isSubmitting, methods };
}
