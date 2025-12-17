import { useEffect, useState } from "react";
import LinkExtension from "@tiptap/extension-link";
import ImageExtension from "@tiptap/extension-image";
import StarterKitExtension from "@tiptap/starter-kit";
import TextAlignExtension from "@tiptap/extension-text-align";
import PlaceholderExtension from "@tiptap/extension-placeholder";
import { useEditor, EditorContent } from "@tiptap/react";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import CodeIcon from "@mui/icons-material/Code";
import VisibilityIcon from "@mui/icons-material/Visibility";

import { Toolbar } from "./toolbar";
import { StyledRoot } from "./styles";
import { editorClasses } from "./classes";

import type { EditorProps } from "./types";

export function Editor({
  sx,
  ref,
  error,
  onChange,
  editable = true,
  value: content = "",
  placeholder = "Write something...",
  ...other
}: EditorProps) {
  const [showHtmlSource, setShowHtmlSource] = useState(false);
  const [htmlSource, setHtmlSource] = useState(content);

  const editor = useEditor({
    content,
    editable,
    immediatelyRender: false,
    extensions: [
      StarterKitExtension.configure({
        heading: { HTMLAttributes: { class: editorClasses.content.heading } },
        horizontalRule: { HTMLAttributes: { class: editorClasses.content.hr } },
        listItem: { HTMLAttributes: { class: editorClasses.content.listItem } },
        blockquote: { HTMLAttributes: { class: editorClasses.content.blockquote } },
        bulletList: { HTMLAttributes: { class: editorClasses.content.bulletList } },
        orderedList: { HTMLAttributes: { class: editorClasses.content.orderedList } }
      }),
      PlaceholderExtension.configure({
        placeholder,
        emptyEditorClass: editorClasses.content.placeholder
      }),
      ImageExtension.configure({
        HTMLAttributes: {
          class: editorClasses.content.image
        }
      }),
      TextAlignExtension.configure({
        types: ["heading", "paragraph"]
      }),
      LinkExtension.configure({
        autolink: true,
        openOnClick: false,
        HTMLAttributes: { class: editorClasses.content.link }
      })
    ],

    onUpdate({ editor: _editor }) {
      const html = _editor.getHTML();
      const cleanHtml = html === "<p></p>" ? "" : html;
      setHtmlSource(cleanHtml);
      onChange?.(cleanHtml);
    },

    ...other
  });

  useEffect(() => {
    if (!content) {
      editor?.commands.clearContent();
      setHtmlSource("");
    } else {
      setHtmlSource(content);
    }
  }, [content, editor]);

  const toggleHtmlSource = () => {
    if (showHtmlSource) {
      // Switching from HTML to visual - update editor with HTML source
      editor?.commands.setContent(htmlSource);
    }
    setShowHtmlSource(!showHtmlSource);
  };

  const handleHtmlSourceChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newHtml = e.target.value;
    setHtmlSource(newHtml);
    onChange?.(newHtml);
  };

  return (
    <StyledRoot
      error={!!error}
      disabled={!editable}
      className={editorClasses.root}
      sx={sx}
    >
      <Toolbar editor={editor}>
        <Tooltip title={showHtmlSource ? "Visual Editor" : "HTML Source"}>
          <IconButton
            size="small"
            onClick={toggleHtmlSource}
            sx={{ ml: "auto" }}
            color={showHtmlSource ? "primary" : "default"}
          >
            {showHtmlSource ? <VisibilityIcon /> : <CodeIcon />}
          </IconButton>
        </Tooltip>
      </Toolbar>

      {showHtmlSource ? (
        <Box
          component="textarea"
          value={htmlSource}
          onChange={handleHtmlSourceChange}
          spellCheck="false"
          placeholder="Enter HTML here..."
          sx={{
            width: "100%",
            height: 480,
            minHeight: 240,
            p: 2,
            fontFamily: "Consolas, Monaco, monospace",
            fontSize: "0.875rem",
            lineHeight: 1.6,
            border: "none",
            outline: "none",
            resize: "vertical",
            backgroundColor: "background.paper",
            color: "text.primary",
            ...(error && {
              backgroundColor: "error.50"
            })
          }}
        />
      ) : (
        <EditorContent
          ref={ref}
          editor={editor}
          spellCheck="false"
          autoComplete="off"
          autoCapitalize="off"
          className={editorClasses.content.root}
        />
      )}
    </StyledRoot>
  );
}
