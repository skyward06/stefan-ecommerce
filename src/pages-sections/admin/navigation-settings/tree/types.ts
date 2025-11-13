import type { RefObject } from "react";
import type { UniqueIdentifier } from "@dnd-kit/core";

export interface TreeItem {
  name: string;
  url: string;
  id: UniqueIdentifier;
  children: TreeItem[];
}

export type TreeItems = TreeItem[];

export interface FlattenedItem extends TreeItem {
  depth: number;
  index: number;
  parentId: UniqueIdentifier | null;
}

export type SensorContext = RefObject<{ offset: number; items: FlattenedItem[] }>;
