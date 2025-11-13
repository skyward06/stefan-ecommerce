import { ReactNode } from "react";
import Checkbox, { CheckboxProps } from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";

interface CheckboxLabelProps extends CheckboxProps {
  label: ReactNode;
}

export default function CheckboxLabel({ label, ...props }: CheckboxLabelProps) {
  return <FormControlLabel label={label} control={<Checkbox {...props} />} />;
}
