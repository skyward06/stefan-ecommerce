import IconButton from "@mui/material/IconButton";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

interface EyeToggleButtonProps {
  show: boolean;
  click: () => void;
}

export function EyeToggleButton({ show, click }: EyeToggleButtonProps) {
  const Icon = show ? Visibility : VisibilityOff;

  return (
    <IconButton size="small" onClick={click}>
      <Icon fontSize="small" sx={{ color: "grey.600" }} />
    </IconButton>
  );
}
