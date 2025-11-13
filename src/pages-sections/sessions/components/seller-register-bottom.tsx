import { BoxLink } from "components/auth";
import { FlexRowCenter } from "components/flex-box";

export function SellerRegisterBottom() {
  return (
    <FlexRowCenter gap={1} mt={3}>
      Already have a seller account?
      <BoxLink title="Login" href="/login" />
    </FlexRowCenter>
  );
}
