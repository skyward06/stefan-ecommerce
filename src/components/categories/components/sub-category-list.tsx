import CategoryMenuListItem from "./category-list-item";
import { SubCategoriesRoot } from "../styles";

interface Item {
  id: string;
  name: string;
  slug: string;
  childCategories?: Item[];
}

export default function SubCategoryList({ data }: { data: Item[] }) {
  return (
    <SubCategoriesRoot elevation={5}>
      {data.map(({ id, name, slug, childCategories }) => {
        const hasChildren = childCategories && childCategories.length > 0;

        return (
          <CategoryMenuListItem
            key={id}
            title={name}
            caret={hasChildren}
            href={`/products?category=${slug}`}
            render={hasChildren ? <SubCategoryList data={childCategories} /> : null}
          />
        );
      })}
    </SubCategoriesRoot>
  );
}
