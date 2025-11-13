interface Category {
  id: string;
  name: string;
  slug: string;
  icon?: string;
  image?: string;
  coverImage?: string;
  level: number;
  parentCategoryId?: string;
  parentCategory?: Category;
  childCategories?: Category[];
  isNew: boolean;
  isFeatured: boolean;
}

export default Category;
