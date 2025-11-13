import { alpha, styled } from "@mui/material/styles";
import Clear from "@mui/icons-material/Clear";

export const Wrapper = styled("div", {
  shouldForwardProp: (prop) => prop !== "isDragActive" && prop !== "error",
})<{ isDragActive?: boolean; error?: boolean | string }>(
  ({ theme, error, isDragActive }) => ({
    minHeight: 200,
    display: "flex",
    outline: "none",
    borderRadius: "8px",
    textAlign: "center",
    paddingBlock: "2rem",
    alignItems: "center",
    paddingInline: "5rem",
    flexDirection: "column",
    justifyContent: "center",
    transition: "all 250ms ease-in-out",
    backgroundColor: theme.palette.grey[100],
    border: `1px dashed ${theme.palette.grey[300]}`,
    ...(isDragActive && {
      borderColor: theme.palette.grey[500],
      backgroundColor: theme.palette.grey[200],
    }),
    ...(error && {
      borderColor: theme.palette.error.main,
      backgroundColor: alpha(theme.palette.error.main, 0.02),
    }),
    ".title": {
      fontSize: 16,
      fontWeight: 500,
      color: theme.palette.grey[600],
    },
    ".divider": {
      marginBlock: "1.5rem",
      span: { color: theme.palette.text.disabled },
      "::before, ::after": { width: 70, borderColor: theme.palette.grey[300] },
    },
    ".caption": {
      fontSize: 13,
      color: theme.palette.grey[600],
    },
    ".btn": {
      marginBottom: "2rem",
      paddingInline: "2rem",
    },
    "& + .images-body": {
      gap: ".5rem",
      display: "flex",
      flexWrap: "wrap",
      flexDirection: "row",
      marginTop: ".5rem",
    },

    [theme.breakpoints.down("md")]: { paddingInline: "2rem" },
  })
);

export const ErrorMsg = styled("p")(({ theme }) => ({
  marginTop: 8,
  fontSize: 12,
  paddingLeft: "1rem",
  color: theme.palette.error.main,
}));

export const StyledRoot = styled("div")(({ theme }) => ({
  width: 70,
  height: 70,
  display: "flex",
  overflow: "hidden",
  borderRadius: "8px",
  position: "relative",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: alpha(theme.palette.info.main, 0.05),
}));

export const StyledClear = styled(Clear)({
  top: 5,
  right: 5,
  fontSize: 14,
  cursor: "pointer",
  position: "absolute",
});
