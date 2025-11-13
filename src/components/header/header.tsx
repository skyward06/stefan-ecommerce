import { PropsWithChildren, Suspense } from "react";

import { Logo } from "./logo";
import CartButton from "./cart-btn";
import LoginButton from "./login-btn";
import MobileHeader from "./mobile-header";
import { StyledRoot, StyledContainer } from "./styles";

export default function Header({ children }: PropsWithChildren) {
  return (
    <StyledRoot>
      <StyledContainer>
        {/* FOR DESKTOP VIEW */}
        <div className="main-header">
          <Suspense>
            <Logo />
          </Suspense>

          {children}

          <div>
            <Suspense>
              <LoginButton />
            </Suspense>

            <CartButton />
          </div>
        </div>

        {/* FOR MOBILE VIEW */}
        <div className="mobile-header">
          <MobileHeader />
        </div>
      </StyledContainer>
    </StyledRoot>
  );
}
