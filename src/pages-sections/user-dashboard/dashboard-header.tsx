"use client";

import Link from "next/link";
import Button from "@mui/material/Button";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import { SvgIconComponent, Menu } from "@mui/icons-material";

import { SideNav } from "components/side-nav";
import { Navigation } from "components/layouts/user-dashboard";

const StyledRoot = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  marginBottom: theme.spacing(3),

  ".header-hold": {
    flexGrow: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    ".left": {
      display: "flex",
      alignItems: "center",
      gap: theme.spacing(1.5),
      ".avatar": {
        width: 35,
        height: 35,
        borderRadius: 8,
        backgroundColor: theme.palette.grey[200]
      }
    },

    ".right": {
      display: "none",
      marginInlineEnd: ".5rem",
      [theme.breakpoints.down("md")]: { display: "flex" }
    }
  },

  [theme.breakpoints.down(475)]: {
    gap: "1rem",
    flexDirection: "column",
    alignItems: "flex-start",
    ".header-hold": { width: "100%" }
  }
}));

interface Props {
  title: string;
  Icon: SvgIconComponent;
  href?: string;
  buttonText?: string;
}

export default function DashboardHeader({ title, buttonText, href, Icon }: Props) {
  return (
    <StyledRoot>
      <div className="header-hold">
        <div className="left">
          {Icon && (
            <Avatar variant="rounded" className="avatar">
              <Icon color="primary" fontSize="small" />
            </Avatar>
          )}

          <Typography noWrap variant="h2">
            {title}
          </Typography>
        </div>

        {/* SHOW ONLY SMALL DEVICE */}
        <div className="right">
          <SideNav
            position="left"
            handler={(close) => (
              <IconButton onClick={close}>
                <Menu fontSize="small" />
              </IconButton>
            )}
          >
            <Navigation />
          </SideNav>
        </div>
      </div>

      {buttonText && href && (
        <div className="btn-wrapper">
          <Button
            href={href}
            color="error"
            disableElevation
            variant="contained"
            LinkComponent={Link}
            className="btn-link"
          >
            {buttonText}
          </Button>
        </div>
      )}
    </StyledRoot>
  );
}
