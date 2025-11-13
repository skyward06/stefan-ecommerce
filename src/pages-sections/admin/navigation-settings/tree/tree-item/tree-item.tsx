import React, { CSSProperties, ReactNode, useState } from "react";

import type { UniqueIdentifier } from "@dnd-kit/core";
import { AnimateLayoutChanges, useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

import Collapse from "@mui/material/Collapse";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Delete from "@mui/icons-material/Delete";
import DragIndicator from "@mui/icons-material/DragIndicator";
import ArrowDropDown from "@mui/icons-material/ArrowDropDown";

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
  renderForm?: ReactNode;
}

const animateLayoutChanges: AnimateLayoutChanges = ({ isSorting, wasDragging }) => {
  return isSorting || wasDragging ? false : true;
};

export function SortableTreeItem({
  id,
  clone,
  depth,
  value,
  renderForm,
  childCount,
  indentationWidth,
  onRemove
}: Props) {
  const [expanded, setExpanded] = useState(false);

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

  const handleExpand = () => {
    setExpanded((prev) => !prev);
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

        <div>
          {renderForm && (
            <IconButton size="small" onClick={handleExpand}>
              <ArrowDropDown fontSize="inherit" />
            </IconButton>
          )}

          {!clone && onRemove && (
            <IconButton size="small" onClick={onRemove}>
              <Delete fontSize="inherit" />
            </IconButton>
          )}
        </div>

        {clone && childCount && childCount > 1 ? (
          <Typography variant="body2" className="count">
            {childCount}
          </Typography>
        ) : null}
      </ContentWrapper>

      {renderForm && (
        <Collapse in={expanded} timeout="auto" unmountOnExit>
          {renderForm}
        </Collapse>
      )}
    </StyledRoot>
  );
}
