import { useCallback, useState } from "react";
import { useSession } from "next-auth/react";

import useToast from "hooks/useToast";
import apiClient from "lib/api";
import { fileUpload } from "services/uploads";
import { ProfilePicProps } from "../types";

export default function useProfilePic({ image }: ProfilePicProps) {
  const { update: updateSession } = useSession();
  const { errorToast } = useToast();
  const [uploadFile, setUploadFile] = useState<string>(image);

  const handleChange = useCallback(
    async (file: File) => {
      setUploadFile(URL.createObjectURL(file));

      if (file) {
        const formData = new FormData();
        formData.append("file", file);

        try {
          const { data } = await fileUpload(formData);
          const payload = { image: data.url };

          await apiClient.patch("/users/profile", payload);
          await updateSession(payload);
        } catch (err) {
          const errorMessage =
            err instanceof Error ? err.message : "An unknown error occurred";
          errorToast(errorMessage);
        }
      }
    },
    [errorToast, updateSession]
  );

  return { uploadFile, handleChange };
}
