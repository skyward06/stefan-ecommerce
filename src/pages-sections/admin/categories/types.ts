export interface Category {
  id: string;
  slug: string;
  name: string;
  isNew: boolean;
  isFeatured: boolean;
  icon: string | null;
  parentCategoryId: string | null;
}
