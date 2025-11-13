import { BoxLink } from "components/auth";
import { FlexRowCenter } from "components/flex-box";

export function RegisterBottom() {
  return (
    <FlexRowCenter gap={1} mt={3}>
      Already have an account?
      <BoxLink title="Login" href="/login" />
    </FlexRowCenter>
  );
}
