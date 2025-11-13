import CategoryList from "components/categories";
import NavigationList from "./nav-list";
import CategoryDropdown from "./category-dropdown";
import { NavBarWrapper, InnerContainer } from "./styles";

export default function Navbar() {
  return (
    <NavBarWrapper elevation={0}>
      <InnerContainer>
        <CategoryDropdown>
          <CategoryList />
        </CategoryDropdown>

        <NavigationList />
      </InnerContainer>
    </NavBarWrapper>
  );
}
