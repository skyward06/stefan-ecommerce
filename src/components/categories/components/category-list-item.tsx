import { ReactNode } from "react";
import Link from "next/link";
import ChevronRight from "icons/ChevronRight";
import { ListItemWrapper } from "../styles";

interface CategoryListItemProps {
  href: string;
  title: string;
  caret?: boolean;
  render?: ReactNode;
}

export default function CategoryListItem({
  href,
  title,
  render,
  caret,
}: CategoryListItemProps) {
  return (
    <ListItemWrapper>
      <Link href={href}>
        <div className="category-dropdown-link">
          <span className="title">{title}</span>
          {caret && <ChevronRight fontSize="small" className="caret-icon" />}
        </div>
      </Link>

      {render ? <div className="mega-menu">{render}</div> : null}
    </ListItemWrapper>
  );
}
