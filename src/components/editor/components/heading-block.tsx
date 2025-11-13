import { useCallback, useState } from "react";
import type { Editor } from "@tiptap/react";

import Menu from "@mui/material/Menu";
import { listClasses } from "@mui/material/List";
import { buttonBaseClasses } from "@mui/material/ButtonBase";

import { ToolbarItem } from "./toolbar-item";
import { HeadingButton } from "../styles";

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

const HEADING_OPTIONS = [
  "Heading 1",
  "Heading 2",
  "Heading 3",
  "Heading 4",
  "Heading 5",
  "Heading 6"
];

export function HeadingBlock({ editor }: { editor: Editor }) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleClick = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  }, []);

  const handleClose = useCallback(() => {
    setAnchorEl(null);
  }, []);

  if (!editor) return null;

  return (
    <>
      <HeadingButton
        id="heading-menu-button"
        aria-haspopup="true"
        aria-label="Heading menu button"
        aria-expanded={anchorEl ? "true" : undefined}
        aria-controls={anchorEl ? "heading-menu-button" : undefined}
        onClick={handleClick}
      >
        {(editor.isActive("heading", { level: 1 }) && "Heading 1") ||
          (editor.isActive("heading", { level: 2 }) && "Heading 2") ||
          (editor.isActive("heading", { level: 3 }) && "Heading 3") ||
          (editor.isActive("heading", { level: 4 }) && "Heading 4") ||
          (editor.isActive("heading", { level: 5 }) && "Heading 5") ||
          (editor.isActive("heading", { level: 6 }) && "Heading 6") ||
          "Paragraph"}
      </HeadingButton>

      <Menu
        id="heading-menu"
        anchorEl={anchorEl}
        open={!!anchorEl}
        onClose={handleClose}
        slotProps={{
          list: { "aria-labelledby": "heading-button" },
          paper: {
            sx: {
              width: 120,
              [`& .${listClasses.root}`]: {
                gap: 0.5,
                display: "flex",
                flexDirection: "column"
              },
              [`& .${buttonBaseClasses.root}`]: {
                px: 1,
                width: 1,
                height: 34,
                justifyContent: "flex-start",
                "&:hover": { backgroundColor: "action.hover" }
              }
            }
          }
        }}
      >
        <ToolbarItem
          component="li"
          label="Paragraph"
          active={editor.isActive("paragraph")}
          onClick={() => {
            handleClose();
            editor.chain().focus().setParagraph().run();
          }}
        />

        {HEADING_OPTIONS.map((heading, index) => {
          const level = (index + 1) as HeadingLevel;

          return (
            <ToolbarItem
              aria-label={heading}
              component="li"
              key={heading}
              label={heading}
              active={editor.isActive("heading", { level })}
              onClick={() => {
                handleClose();
                editor.chain().focus().toggleHeading({ level }).run();
              }}
              sx={{
                ...(heading !== "Paragraph" && {
                  fontSize: 18 - index,
                  fontWeight: "fontWeightBold"
                })
              }}
            />
          );
        })}
      </Menu>
    </>
  );
}
