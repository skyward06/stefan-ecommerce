import { useEffect } from "react";
import LinkExtension from "@tiptap/extension-link";
import ImageExtension from "@tiptap/extension-image";
import StarterKitExtension from "@tiptap/starter-kit";
import TextAlignExtension from "@tiptap/extension-text-align";
import PlaceholderExtension from "@tiptap/extension-placeholder";
import { useEditor, EditorContent } from "@tiptap/react";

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
      onChange?.(html === "<p></p>" ? "" : html);
    },

    ...other
  });

  useEffect(() => {
    if (!content) {
      editor?.commands.clearContent();
    }
  }, [content, editor]);

  return (
    <StyledRoot
      error={!!error}
      disabled={!editable}
      className={editorClasses.root}
      sx={sx}
    >
      <Toolbar editor={editor} />

      <EditorContent
        ref={ref}
        editor={editor}
        spellCheck="false"
        autoComplete="off"
        autoCapitalize="off"
        className={editorClasses.content.root}
      />
    </StyledRoot>
  );
}
