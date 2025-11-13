"use client";

import { Fragment } from "react";
import { signIn } from "next-auth/react";

import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";

import Google from "icons/Google";

export function SocialButtons() {
  return (
    <Fragment>
      <Divider className="divider">or</Divider>

      <Button
        fullWidth
        type="button"
        className="google-btn"
        startIcon={<Google />}
        onClick={() => signIn("google")}
      >
        Continue with Google
      </Button>
    </Fragment>
  );
}
