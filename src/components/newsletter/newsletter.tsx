"use client";

import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Modal from "@mui/material/Modal";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import IconButton from "@mui/material/IconButton";
import ClickAwayListener from "@mui/material/ClickAwayListener";
import { styled } from "@mui/material/styles";
import Clear from "@mui/icons-material/Clear";
import debounce from "lodash/debounce";
import { H1, Paragraph, Span } from "../Typography";
import CheckboxLabel from "components/label-checkbox";
import SocialIcons from "./social-icons";

const Wrapper = styled("div", {
  shouldForwardProp: (prop) => prop !== "img",
})<{ img: string }>(({ theme, img }) => ({
  top: "50%",
  padding: 0,
  left: "50%",
  width: "100%",
  maxWidth: 1020,
  height: "auto",
  borderRadius: 8,
  outline: "none",
  position: "absolute",
  boxShadow: theme.shadows[3],
  transform: "translate(-50%, -50%)",
  backgroundColor: theme.palette.background.paper,
  ".clear-btn": {
    top: 8,
    right: 8,
    zIndex: 2,
    position: "absolute",
  },
  [theme.breakpoints.between("sm", "md")]: {
    padding: 24,
    maxWidth: 620,
  },
  [theme.breakpoints.up("md")]: {
    padding: 32,
    height: 550,
    ":after": {
      content: "''",
      width: "100%",
      height: "100%",
      backgroundImage: `url(${img})`,
      backgroundRepeat: "no-repeat",
      backgroundPosition: "left",
      top: 0,
      left: 0,
      zIndex: 1,
      position: "absolute",
      ...(theme.direction === "rtl" && {
        right: 0,
        marginRight: "auto",
        backgroundPosition: "right",
        transform: "rotateX(180deg) rotateZ(180deg)",
      }),
    },
  },
}));

export default function Newsletter({
  image = "/assets/images/newsletter/bg-1.png",
}: {
  image?: string;
}) {
  const [open, setOpen] = useState(false);
  const handleClose = () => setOpen(false);

  useEffect(() => {
    if (!window) return;

    if (!window.sessionStorage.getItem("newsletter")) {
      debounce(() => {
        setOpen(true);
        window.sessionStorage.setItem("newsletter", "true");
      }, 2000)();
    }
  }, []);

  return (
    <ClickAwayListener onClickAway={handleClose}>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
        sx={{ zIndex: 999999999 }}
      >
        <Wrapper img={image}>
          <Grid container spacing={2}>
            <Grid
              size={{ lg: 6, md: 6 }}
              display={{ md: "flex", xs: "none" }}
            />

            <Grid size={{ lg: 6, md: 6, xs: 12 }} alignItems="center">
              <Box textAlign="center" p={3} position="relative" zIndex={2}>
                <Paragraph fontSize={22} fontWeight={700}>
                  UP TO <Span color="primary.main">30% OFF</Span>
                </Paragraph>

                <H1 fontSize={36} fontWeight={700} mb={2}>
                  Sign up to <Span color="primary.main">BAZAAR</Span>
                </H1>

                <Paragraph color="grey.600" mb={5}>
                  Subscribe to the BAZAR eCommerce newsletter to receive timely
                  updates from your favorite products.
                </Paragraph>

                <TextField
                  fullWidth
                  placeholder="Enter your email address"
                  sx={{
                    mb: 2,
                    "& input": { padding: 2, textAlign: "center" },
                    "& .MuiOutlinedInput-notchedOutline": {
                      borderColor: "grey.300",
                    },
                  }}
                />

                <Button
                  variant="contained"
                  fullWidth
                  color="primary"
                  sx={{ p: 1.5 }}
                >
                  SUBMIT
                </Button>

                <SocialIcons />

                <CheckboxLabel defaultChecked label="No, Thanks" />
              </Box>
            </Grid>
          </Grid>

          <IconButton onClick={handleClose} className="clear-btn">
            <Clear sx={{ color: "grey.900" }} />
          </IconButton>
        </Wrapper>
      </Modal>
    </ClickAwayListener>
  );
}
