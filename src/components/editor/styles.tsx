import ButtonBase from "@mui/material/ButtonBase";
import Stack, { type StackProps } from "@mui/material/Stack";
import { styled } from "@mui/material/styles";

import { editorClasses } from "./classes";

const MARGIN = "0.75em";

interface StyledRootProps extends StackProps {
  error?: boolean;
  disabled?: boolean;
}

export const StyledRoot = styled(Stack, {
  shouldForwardProp: (prop) => prop !== "error" && prop !== "disabled"
})<StyledRootProps>(({ error, disabled, theme }) => ({
  minHeight: 240,
  borderRadius: 8,
  border: `1px solid ${theme.palette.divider}`,
  scrollbarWidth: "thin",
  scrollbarColor: `${theme.palette.text.disabled} ${theme.palette.divider}`,
  ...(error && { border: `1px solid ${theme.palette.error.main}` }),
  ...(disabled && { opacity: 0.5, pointerEvents: "none" }),

  [`& .${editorClasses.content.placeholder}:first-of-type::before`]: {
    height: 0,
    float: "left",
    pointerEvents: "none",
    content: "attr(data-placeholder)",
    color: theme.palette.text.disabled
  },

  [`& .${editorClasses.content.root}`]: {
    display: "flex",
    flex: "1 1 auto",
    overflowY: "auto",
    flexDirection: "column",
    borderBottomLeftRadius: "inherit",
    borderBottomRightRadius: "inherit",
    backgroundColor: theme.palette.background.paper,
    ...(error && {
      backgroundColor: theme.palette.error[50]
    }),
    "& .tiptap": {
      "> * + *": {
        marginTop: 0,
        marginBottom: MARGIN
      },
      "&.ProseMirror": {
        flex: "1 1 auto",
        outline: "none",
        padding: theme.spacing(1, 2)
      },

      h1: {
        ...theme.typography.h1,
        marginTop: 40,
        marginBottom: 8
      },
      h2: {
        ...theme.typography.h2,
        marginTop: 40,
        marginBottom: 8
      },
      h3: {
        ...theme.typography.h3,
        marginTop: 24,
        marginBottom: 8
      },
      h4: {
        ...theme.typography.h4,
        marginTop: 24,
        marginBottom: 8
      },
      h5: {
        ...theme.typography.h5,
        marginTop: 24,
        marginBottom: 8
      },
      h6: {
        ...theme.typography.h6,
        marginTop: 24,
        marginBottom: 8
      },
      p: {
        ...theme.typography.body1,
        marginBottom: "1.25rem"
      },

      [`& .${editorClasses.content.link}`]: {
        color: theme.palette.info.main,
        textDecoration: "underline"
      },

      [`& .${editorClasses.content.hr}`]: {
        flexShrink: 0,
        borderWidth: 0,
        margin: "2em 0",
        msFlexNegative: 0,
        WebkitFlexShrink: 0,
        borderStyle: "solid",
        borderBottomWidth: "thin",
        borderColor: theme.palette.divider
      },

      [`& .${editorClasses.content.image}`]: {
        width: "100%",
        height: "auto",
        maxWidth: "100%",
        margin: "auto auto 1.25em"
      },

      [`& .${editorClasses.content.bulletList}`]: {
        paddingLeft: 16,
        listStyleType: "disc"
      },

      [`& .${editorClasses.content.orderedList}`]: {
        paddingLeft: 16
      },

      [`& .${editorClasses.content.listItem}`]: {
        lineHeight: 2,
        "& > p": {
          margin: 0,
          display: "inline-block"
        }
      },

      [`& .${editorClasses.content.blockquote}`]: {
        lineHeight: 1.5,
        fontSize: "1.5em",
        margin: "24px auto",
        position: "relative",
        fontFamily: "Georgia, serif",
        padding: theme.spacing(3, 3, 3, 8),
        color: theme.palette.text.secondary,
        borderLeft: `solid 8px ${theme.palette.divider}`,
        [theme.breakpoints.up("md")]: {
          width: "100%",
          maxWidth: 640
        },
        "& p": {
          margin: 0,
          fontSize: "inherit",
          fontFamily: "inherit"
        },
        "&::before": {
          left: 16,
          top: -8,
          display: "block",
          fontSize: "3em",
          content: '"\\201C"',
          position: "absolute",
          color: theme.palette.text.disabled
        }
      }
    }
  }
}));

export const HeadingButton = styled(ButtonBase)(({ theme }) => ({
  width: 120,
  height: 32,
  borderRadius: 6,
  justifyContent: "space-between",
  paddingInline: theme.spacing(1),
  border: `1px solid ${theme.palette.divider}`
}));
