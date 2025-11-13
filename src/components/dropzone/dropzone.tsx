import { Fragment, PropsWithChildren, useCallback, useState } from "react";
import { FileRejection, useDropzone } from "react-dropzone";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import { ErrorMsg, Wrapper } from "./styles";

interface DropzoneProps extends PropsWithChildren {
  title?: string;
  error?: string;
  maxFiles?: number;
  imageSize?: string;
  multiple?: boolean;
  disabled?: boolean;
  onChange: (files: File[]) => void;
}

export default function Dropzone({
  error,
  children,
  onChange,
  maxFiles = 1,
  disabled = false,
  multiple = false,
}: DropzoneProps) {
  const [errors, setErrors] = useState<FileRejection[]>([]);
  const onDrop = useCallback(
    (acceptedFiles: File[]) => onChange(acceptedFiles),
    [onChange]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    maxFiles,
    multiple,
    disabled,
    maxSize: 2000000, // 2MB
    accept: { "image/*": [".png", ".gif", ".jpeg", ".jpg"] },
    onDragEnter: () => setErrors([]),
    onFileDialogOpen: () => setErrors([]),
    onDropRejected: (rejections) => setErrors(rejections),
  });

  return (
    <Fragment>
      <Wrapper
        isDragActive={isDragActive}
        error={errors.length > 0 || error}
        {...getRootProps()}
      >
        <input {...getInputProps()} />

        <h5 className="title">Drop file here or click to upload</h5>

        <Divider className="divider">
          <span>OR</span>
        </Divider>

        <Button
          disabled={disabled}
          color="info"
          variant="outlined"
          className="btn"
        >
          Select files
        </Button>

        <p className="caption">
          Drop files here or click to browse through your machine.
        </p>
      </Wrapper>

      {/* PREVIEW FILES/IMAGES */}
      {children && <div className="images-body">{children}</div>}

      {/* ERROR FOR MAX SIZE LIMITATION */}
      {errors.length > 0 && <ErrorMsg>{errors[0].errors[0].message}</ErrorMsg>}

      {error && <ErrorMsg>{error}</ErrorMsg>}
    </Fragment>
  );
}
