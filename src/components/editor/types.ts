import type { Theme, SxProps } from "@mui/material/styles";
import type { Editor, EditorOptions } from "@tiptap/react";

export interface EditorProps extends Partial<EditorOptions> {
  value?: string;
  error?: boolean;
  sx?: SxProps<Theme>;
  placeholder?: string;
  onChange?: (value: string) => void;
  ref?: React.RefObject<HTMLDivElement>;
}

export interface TiptapEditorProps {
  editor: Editor | null;
}

export interface EditorToolbarItemProps {
  icon?: React.ReactNode;
  label?: string;
  active?: boolean;
  disabled?: boolean;
}
