"use client";

import { Fragment, useCallback, useState } from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import Accordion from "@mui/material/Accordion";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import AccordionSummary from "@mui/material/AccordionSummary";
import Clear from "@mui/icons-material/Clear";
import MenuIcon from "@mui/icons-material/Menu";
import ExpandMore from "@mui/icons-material/ExpandMore";

import { NavLink } from "components/nav-link";
import { MobileDrawerRoot } from "./styles";
import { Menu } from "models/Setting.model";

const accordionStyles = {
  "&:not(:last-child)": { borderBottom: 0 },
  "&:before": { display: "none" }
};

const accordionSummaryStyles = {
  padding: 0,
  minHeight: 48,
  boxShadow: "none",
  "& .Mui-expanded": { color: "primary.main", margin: 0 },
  "& .MuiAccordionSummary-expandIconWrapper.Mui-expanded": {
    margin: 0,
    "& .MuiSvgIcon-root": { color: "primary.main" }
  }
};

const buttonStyles = {
  flexShrink: 0,
  color: "grey.600"
};

interface Props {
  data: Menu[];
}

export default function MobileSidebar({ data }: Props) {
  const [openDrawer, setOpenDrawer] = useState(false);

  const handleClose = useCallback(() => setOpenDrawer(false), []);
  const handleOpen = useCallback(() => setOpenDrawer(true), []);

  if (!data || data.length === 0) return null;

  return (
    <Fragment>
      <IconButton onClick={handleOpen} sx={buttonStyles}>
        <MenuIcon />
      </IconButton>

      <Drawer anchor="left" open={openDrawer} onClose={handleClose}>
        <MobileDrawerRoot>
          <div className="content">
            <IconButton onClick={handleClose} className="close-icon">
              <Clear fontSize="small" />
            </IconButton>

            {/* MULTI LEVEL MENU RENDER */}
            {renderLevels(data, handleClose)}
          </div>
        </MobileDrawerRoot>
      </Drawer>
    </Fragment>
  );
}

const renderLevels = (data: Menu[], handleClose: () => void) => {
  return data.map((item: Menu, index: number) => {
    if (item.children.length > 0) {
      return (
        <Accordion square key={index} elevation={0} disableGutters sx={accordionStyles}>
          <AccordionSummary expandIcon={<ExpandMore />} sx={accordionSummaryStyles}>
            <Typography variant="h6">{item.name}</Typography>
          </AccordionSummary>

          <Box mx={2}>{renderLevels(item.children, handleClose)}</Box>
        </Accordion>
      );
    }

    return (
      <Box key={index} py={1}>
        <NavLink href={item.url} onClick={handleClose}>
          {item.name}
        </NavLink>
      </Box>
    );
  });
};
