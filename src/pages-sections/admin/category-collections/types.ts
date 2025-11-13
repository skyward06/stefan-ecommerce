export interface CategoryCollection {
  id: string;
  name: string;
  slug: string;
  categories: Category[];
}

interface Category {
  id: string;
  name: string;
}

export interface CollectionRowItem {
  no: number;
  id: string;
  name: string;
  slug: string;
  categories: number;
}
