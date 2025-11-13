import SubCategoryList from "./components/sub-category-list";
import CategoryListItem from "./components/category-list-item";
import { StyledRoot } from "./styles";

import { getCategoriesWithParent } from "services/categories";

export default async function CategoryList() {
  const categories = await getCategoriesWithParent();
  if (!categories || categories.length === 0) return null;

  return (
    <StyledRoot>
      {categories.map(({ id, name, slug, childCategories }) => {
        const hasChildren = childCategories.length > 0;

        return (
          <CategoryListItem
            key={id}
            title={name}
            caret={hasChildren}
            href={`/products?category=${slug}`}
            render={hasChildren ? <SubCategoryList data={childCategories} /> : null}
          />
        );
      })}
    </StyledRoot>
  );
}
