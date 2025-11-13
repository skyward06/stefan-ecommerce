import { Controller, useFormContext } from "react-hook-form";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";

interface Props {
  name: string;
  label: string;
  loading?: boolean;
  disabled?: boolean;
  options: { name: string; id: string }[];
}

export function AutocompleteBox({ options, name, label, disabled, loading }: Props) {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <Autocomplete
          {...field}
          freeSolo
          disableClearable
          disabled={disabled}
          id={`${name}-autocomplete`}
          options={options}
          loading={loading}
          value={options.find((option) => option.id === field.value) || ""}
          getOptionKey={(option) => (typeof option === "string" ? option : option.name)}
          getOptionLabel={(option) => (typeof option === "string" ? option : option.name)}
          onChange={(_, value) => {
            field.onChange(typeof value === "string" ? value : value?.id || "");
          }}
          renderInput={(params) => (
            <TextField
              {...params}
              fullWidth
              size="medium"
              label={label}
              error={!!error}
              helperText={error?.message}
            />
          )}
        />
      )}
    />
  );
}
