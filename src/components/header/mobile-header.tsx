import { Logo } from "./logo";
import CartButton from "./cart-btn";
import LoginButton from "./login-btn";
import MobileSidebar from "./mobile-sidebar";
import { MobileStyled } from "./styles";

import { parseJson } from "lib/helpers";
import { HEADER_KEYS } from "utils/constants";
import { getSetting } from "services/settings";
import { Menu } from "models/Setting.model";

export default async function MobileHeader() {
  const data = await getSetting(HEADER_KEYS.navigation);
  const navigation = data ? parseJson<Menu[]>(data.value) : [];

  return (
    <MobileStyled>
      <div className="left-content">
        <MobileSidebar data={navigation} />
      </div>

      <Logo />

      <div className="right-content">
        <LoginButton />
        <CartButton />
      </div>
    </MobileStyled>
  );
}
