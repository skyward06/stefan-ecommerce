import type { PropsWithChildren, ReactNode } from "react";

import { AuthBrand } from "components/auth";
import { FlexRowCenter } from "components/flex-box";
import { appConfig } from "utils/config";

import { SocialButtons } from "./components";
import { StyledCard } from "./styles";

interface Props extends PropsWithChildren {
  bottomContent: ReactNode;
  showSocialButtons?: boolean;
}

export default function AuthLayout({
  children,
  bottomContent,
  showSocialButtons = true
}: Props) {
  return (
    <FlexRowCenter flexDirection="column" minHeight="100vh" px={2}>
      <StyledCard elevation={6}>
        <AuthBrand title={`Welcome To ${appConfig.appName}`} />

        {children}

        {showSocialButtons && <SocialButtons />}

        {bottomContent}
      </StyledCard>
    </FlexRowCenter>
  );
}
