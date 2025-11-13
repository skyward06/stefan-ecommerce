"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

import {
  Announcements,
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragStartEvent,
  DragOverlay,
  DragMoveEvent,
  DragEndEvent,
  DragOverEvent,
  MeasuringStrategy,
  DropAnimation,
  Modifier,
  defaultDropAnimation,
  UniqueIdentifier
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  verticalListSortingStrategy
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

import Portal from "@mui/material/Portal";

import { SortableTreeItem } from "./tree-item";
import {
  buildTree,
  flattenTree,
  getProjection,
  getChildCount,
  removeItem,
  updateItem
} from "./utilities";
import { sortableTreeKeyboardCoordinates } from "./keyboard-coordinates";
import type { FlattenedItem, SensorContext, TreeItems } from "./types";

import { initialItems } from "./initial-items";
import { NavigationForm } from "../navigation-form";

const measuring = {
  droppable: {
    strategy: MeasuringStrategy.Always
  }
};

const dropAnimationConfig: DropAnimation = {
  keyframes({ transform }) {
    return [
      {
        opacity: 1,
        transform: CSS.Transform.toString(transform.initial)
      },
      {
        opacity: 0,
        transform: CSS.Transform.toString({
          ...transform.final,
          x: transform.final.x + 5,
          y: transform.final.y + 5
        })
      }
    ];
  },
  easing: "ease-out",
  sideEffects({ active }) {
    active.node.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: defaultDropAnimation.duration,
      easing: defaultDropAnimation.easing
    });
  }
};

interface Props {
  items: TreeItems;
  indentationWidth?: number;
  onUpdateItems: (items: TreeItems) => void;
}

export function SortableTree({ items, indentationWidth = 40, onUpdateItems }: Props) {
  const [offsetLeft, setOffsetLeft] = useState(0);
  const [overId, setOverId] = useState<UniqueIdentifier | null>(null);
  const [activeId, setActiveId] = useState<UniqueIdentifier | null>(null);

  const flattenedItems = useMemo(() => flattenTree(items), [items]);

  const sortedIds = useMemo(() => flattenedItems.map(({ id }) => id), [flattenedItems]);

  const activeItem = activeId ? flattenedItems.find(({ id }) => id === activeId) : null;

  const projected =
    activeId && overId
      ? getProjection(flattenedItems, activeId, overId, offsetLeft, indentationWidth)
      : null;

  const sensorContext: SensorContext = useRef({
    items: flattenedItems,
    offset: offsetLeft
  });

  const [coordinateGetter] = useState(() =>
    sortableTreeKeyboardCoordinates(sensorContext, indentationWidth)
  );

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter })
  );

  useEffect(() => {
    sensorContext.current = {
      items: flattenedItems,
      offset: offsetLeft
    };
  }, [flattenedItems, offsetLeft]);

  function handleDragStart({ active: { id: activeId } }: DragStartEvent) {
    setActiveId(activeId);
    setOverId(activeId);
  }

  function handleDragMove({ delta }: DragMoveEvent) {
    setOffsetLeft(delta.x);
  }

  function handleDragOver({ over }: DragOverEvent) {
    setOverId(over?.id ?? null);
  }

  function handleDragEnd({ active, over }: DragEndEvent) {
    resetState();

    if (projected && over) {
      const { depth, parentId } = projected;
      const clonedItems: FlattenedItem[] = JSON.parse(JSON.stringify(flattenTree(items)));
      const overIndex = clonedItems.findIndex(({ id }) => id === over.id);
      const activeIndex = clonedItems.findIndex(({ id }) => id === active.id);
      const activeTreeItem = clonedItems[activeIndex];

      clonedItems[activeIndex] = { ...activeTreeItem, depth, parentId };

      const sortedItems = arrayMove(clonedItems, activeIndex, overIndex);
      const newItems = buildTree(sortedItems);

      onUpdateItems(newItems);
    }
  }

  function resetState() {
    setOverId(null);
    setActiveId(null);
    setOffsetLeft(0);
  }

  function handleRemove(id: UniqueIdentifier) {
    onUpdateItems(removeItem(items, id));
  }

  function handleUpdate(id: UniqueIdentifier, name: string, url?: string) {
    onUpdateItems(updateItem(items, id, name, url));
  }

  return (
    <DndContext
      sensors={sensors}
      measuring={measuring}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragMove={handleDragMove}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={sortedIds} strategy={verticalListSortingStrategy}>
        {flattenedItems.map(({ id, depth, name, url }) => (
          <SortableTreeItem
            key={id}
            id={id}
            value={name}
            indentationWidth={indentationWidth}
            depth={id === activeId && projected ? projected.depth : depth}
            onRemove={() => handleRemove(id)}
            renderForm={
              <NavigationForm
                item={{ name, url }}
                onSubmit={(name, url) => handleUpdate(id, name, url)}
              />
            }
          />
        ))}

        <Portal>
          <DragOverlay dropAnimation={dropAnimationConfig}>
            {activeId && activeItem ? (
              <SortableTreeItem
                clone
                id={activeId}
                value={activeItem.name}
                depth={activeItem.depth}
                indentationWidth={indentationWidth}
                childCount={getChildCount(items, activeId) + 1}
              />
            ) : null}
          </DragOverlay>
        </Portal>
      </SortableContext>
    </DndContext>
  );
}
