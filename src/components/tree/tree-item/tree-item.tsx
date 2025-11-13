import React, { CSSProperties } from "react";

import type { UniqueIdentifier } from "@dnd-kit/core";
import { AnimateLayoutChanges, useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Delete from "@mui/icons-material/Delete";
import DragIndicator from "@mui/icons-material/DragIndicator";

import { ContentWrapper, StyledRoot } from "./styles";

interface Props {
  id: UniqueIdentifier;
  depth: number;
  value: string;
  clone?: boolean;
  ghost?: boolean;
  childCount?: number;
  indentationWidth: number;
  onRemove?: () => void;
}

const animateLayoutChanges: AnimateLayoutChanges = ({ isSorting, wasDragging }) => {
  return isSorting || wasDragging ? false : true;
};

export function SortableTreeItem({
  id,
  clone,
  depth,
  value,
  childCount,
  indentationWidth,
  onRemove
}: Props) {
  const {
    attributes,
    isDragging,
    isSorting,
    listeners,
    transform,
    transition,
    setDraggableNodeRef,
    setDroppableNodeRef
  } = useSortable({ id, animateLayoutChanges });

  const style: CSSProperties = {
    transition,
    transform: CSS.Translate.toString(transform)
  };

  return (
    <StyledRoot
      clone={clone}
      depth={depth}
      isSorting={isSorting}
      isDragging={isDragging}
      indentationWidth={indentationWidth}
      ref={setDroppableNodeRef}
    >
      <ContentWrapper ref={setDraggableNodeRef} style={style} className="tree-item">
        <IconButton {...attributes} {...listeners} size="small">
          <DragIndicator fontSize="inherit" />
        </IconButton>

        <Typography variant="body2" noWrap sx={{ flexGrow: 1, pl: 1 }}>
          {value}
        </Typography>

        {!clone && onRemove && (
          <IconButton size="small" onClick={onRemove}>
            <Delete fontSize="inherit" />
          </IconButton>
        )}

        {clone && childCount && childCount > 1 ? (
          <Typography variant="body2" className="count">
            {childCount}
          </Typography>
        ) : null}
      </ContentWrapper>
    </StyledRoot>
  );
}
