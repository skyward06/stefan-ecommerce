export interface TableColDef {
  id: string;
  label: string;
  align: "left" | "right" | "center";
}

export type TableOrder = "asc" | "desc" | undefined;

export type TableSortDirection = "asc" | "desc" | false;
