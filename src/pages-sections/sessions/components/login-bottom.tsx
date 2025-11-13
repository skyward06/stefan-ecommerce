import { Fragment } from "react";
import { BoxLink } from "components/auth";
import { FlexBox, FlexRowCenter } from "components/flex-box";

export function LoginBottom() {
  return (
    <Fragment>
      <FlexRowCenter gap={1} my={3}>
        Don&apos;t have account?
        <BoxLink title="Register" href="/register" />
      </FlexRowCenter>

      <FlexBox gap={1} py={2} borderRadius={1} bgcolor="grey.200" justifyContent="center">
        Forgot your password?
        <BoxLink title="Reset It" href="/forgot-password" />
      </FlexBox>
    </Fragment>
  );
}
