import Card from "@mui/material/Card";
import MenuItem from "@mui/material/MenuItem";
import KeyboardArrowDown from "@mui/icons-material/KeyboardArrowDown";

import { NavLink } from "components/nav-link";
import { FlexBox } from "components/flex-box";
import { NavRootItem, NavItemList } from "./styles";

import { HEADER_KEYS } from "utils/constants";
import { getSetting } from "services/settings";
import { parseJson } from "lib/helpers";
import { Menu } from "models/Setting.model";

export default async function NavigationList() {
  const data = await getSetting(HEADER_KEYS.navigation);
  const navigation = data ? parseJson<Menu[]>(data.value) : [];

  if (!navigation || navigation.length === 0) return null;

  const renderRootLevel = navigation.map((nav) => {
    if (nav.children.length > 0) {
      return (
        <NavItemList key={nav.id}>
          <div className="nav-item">
            {nav.name}
            <KeyboardArrowDown className="icon" />
          </div>

          <div className="child-nav-list">
            <Card elevation={5} className="card">
              {nav.children.map((item) => (
                <NavLink href={item.url} key={item.id}>
                  <MenuItem>{item.name}</MenuItem>
                </NavLink>
              ))}
            </Card>
          </div>
        </NavItemList>
      );
    }

    return (
      <NavRootItem key={nav.id} href={nav.url}>
        {nav.name}
      </NavRootItem>
    );
  });

  return <FlexBox gap={3}>{renderRootLevel}</FlexBox>;
}
