import Switch, { SwitchProps, switchClasses } from "@mui/material/Switch";
import { styled } from "@mui/material/styles";

const StyledSwitch = styled(Switch)(({ theme }) => ({
  padding: 8,
  [`& .${switchClasses.switchBase}.${switchClasses.root}`]: {
    backgroundColor: "transparent"
  },
  [`& .${switchClasses.track}`]: {
    opacity: 1,
    borderRadius: 22 / 2,
    backgroundColor: theme.palette.grey[400],
    "&:before, &:after": {
      width: 16,
      height: 16,
      top: "50%",
      content: '""',
      position: "absolute",
      transform: "translateY(-50%)"
    }
  },
  [`& .${switchClasses.thumb}`]: {
    width: 16,
    height: 16,
    margin: "2px",
    boxShadow: "none",
    backgroundColor: theme.palette.grey[600]
  },
  [`& .${switchClasses.switchBase}.${switchClasses.checked} .${switchClasses.thumb}`]: {
    backgroundColor: theme.palette.info.main
  }
}));

export default function BazaarSwitch(props: SwitchProps) {
  return <StyledSwitch {...props} />;
}
