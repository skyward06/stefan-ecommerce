import { styled } from "@mui/material/styles";

interface StyledRootProps {
  clone?: boolean;
  isSorting?: boolean;
  isDragging?: boolean;
  indentationWidth: number;
  depth: number;
}

export const StyledRoot = styled("div", {
  shouldForwardProp: (prop) =>
    prop !== "clone" &&
    prop !== "isSorting" &&
    prop !== "isDragging" &&
    prop !== "indentationWidth" &&
    prop !== "depth"
})<StyledRootProps>(
  ({ theme, clone, isSorting, isDragging, indentationWidth, depth }) => ({
    "--spacing": `${indentationWidth * depth}px`,
    paddingLeft: "var(--spacing)",
    marginBottom: "-1px",
    borderRadius: 4,
    backgroundColor: theme.palette.background.paper,

    ...(clone && {
      padding: 0,
      paddingTop: "5px",
      paddingLeft: "10px",
      pointerEvents: "none",
      display: "inline-block",
      "& .tree-item": {
        "--vertical-padding": "5px",
        paddingRight: "24px",
        borderRadius: "4px",
        boxShadow: "0px 15px 15px 0 rgba(34, 33, 81, 0.1)"
      }
    }),
    ...(isDragging && {
      opacity: 0.5,
      "& .tree-item > *": {
        boxShadow: "none",
        backgroundColor: "transparent"
      }
    }),
    ...(isSorting && { pointerEvents: "none" })
  })
);

export const ContentWrapper = styled("div")(({ theme }) => ({
  "--vertical-padding": "10px",
  position: "relative",
  display: "flex",
  alignItems: "center",
  padding: "var(--vertical-padding) 10px",
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: 8,
  marginBottom: 8,

  ".count": {
    marginInlineStart: 8,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: 20,
    height: 20,
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.common.white,
    borderRadius: "50%"
  }
}));
