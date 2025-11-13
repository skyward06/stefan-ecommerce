import { useFormContext, Controller } from "react-hook-form";
import MuiTextField, { TextFieldProps } from "@mui/material/TextField";

type Props = TextFieldProps & {
  name: string;
  acceptOnlyNumbers?: boolean;
};

export function TextField({
  name,
  helperText,
  type,
  acceptOnlyNumbers,
  ...other
}: Props) {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <MuiTextField
          {...field}
          type={type}
          value={field.value}
          error={Boolean(error)}
          helperText={error?.message || helperText}
          onChange={(e) => {
            const value = e.target.value;
            if (acceptOnlyNumbers) {
              if (isNaN(+value)) return;
              field.onChange(value);
            } else if (type === "number") {
              field.onChange(+value);
            } else {
              field.onChange(value);
            }
          }}
          {...other}
        />
      )}
    />
  );
}
