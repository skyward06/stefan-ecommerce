import { useCallback, useState } from "react";
import { Controller, useFormContext } from "react-hook-form";

import Dropzone, { UploadImage, UploadLoading } from "components/dropzone";
import { multipleFileUpload } from "services/uploads";
import { InitialValues } from "./initial-values";

export function UploadImages() {
  const [uploadLength, setUploadLength] = useState(0);
  const { control, watch, setValue, setError } = useFormContext<InitialValues>();

  const images = watch("images", []) as string[];

  const handleChangeDropZone = useCallback(
    async (files: File[]) => {
      if (files.length === 0) return;

      try {
        setUploadLength(files.length);
        const formData = new FormData();
        files.forEach((file) => formData.append("files", file));

        const { data } = await multipleFileUpload(formData);
        setValue("images", [...images, ...data.urls], { shouldValidate: true });
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Upload failed";
        setError("images", { message: errorMessage });
      } finally {
        setUploadLength(0);
      }
    },
    [images, setValue, setError]
  );

  const handleDeletePreview = useCallback(
    (index: number) => {
      const newImages = images.filter((_, i) => i !== index);
      setValue("images", newImages);
    },
    [images, setValue]
  );

  return (
    <Controller
      name="images"
      control={control}
      render={({ field, fieldState }) => (
        <Dropzone
          multiple
          maxFiles={5}
          onChange={handleChangeDropZone}
          error={fieldState.error?.message}
        >
          {field.value?.map((field, index) => (
            <UploadImage
              key={field + index}
              imgUrl={field}
              handleFileDelete={() => handleDeletePreview(index)}
            />
          ))}

          {[...Array(uploadLength)].map((_, index) => (
            <UploadLoading key={index} />
          ))}
        </Dropzone>
      )}
    />
  );
}
