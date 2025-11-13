import { useCallback, useState } from "react";
import { Controller, useFormContext } from "react-hook-form";
import Dropzone, { UploadImage, UploadLoading } from "components/dropzone";
import { fileUpload } from "services/uploads";

interface UploadFieldProps {
  name: string;
}

export function UploadField({ name }: UploadFieldProps) {
  const [uploading, setUploading] = useState(false);
  const { control, setValue, setError, trigger } = useFormContext();

  const handleChangeDropZone = useCallback(
    async (files: File[]) => {
      const file = files[0];

      if (!file) return;

      try {
        setUploading(true);
        const formData = new FormData();
        formData.append("file", file);

        const { data } = await fileUpload(formData);
        setValue(name, data.url);

        // trigger form validation
        trigger(name);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Unknown error";
        setError(name, { message: errorMessage });
      } finally {
        setUploading(false);
      }
    },
    [name, setValue, setError, trigger]
  );

  const handleDeletePreview = useCallback(() => {
    setValue(name, "");
  }, [name, setValue]);

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Dropzone onChange={handleChangeDropZone} error={fieldState.error?.message}>
          {field.value && (
            <UploadImage imgUrl={field.value} handleFileDelete={handleDeletePreview} />
          )}

          {uploading && <UploadLoading />}
        </Dropzone>
      )}
    />
  );
}
