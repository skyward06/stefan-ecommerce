import Category from "./Category.model";

interface Brand {
  id: string;
  name: string;
  slug: string;
  isNew: boolean;
  categoryId: string;
  isFeatured: boolean;
  category?: Category;
  image?: string;
  logo?: string;
}

export default Brand;
