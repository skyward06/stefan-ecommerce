"use client";

import { useState } from "react";
import MenuItem from "@mui/material/MenuItem";
import Collapse from "@mui/material/Collapse";
import IconButton from "@mui/material/IconButton";
import ListItemText from "@mui/material/ListItemText";
import PlaylistAdd from "@mui/icons-material/PlaylistAdd";
import ArrowDropDown from "@mui/icons-material/ArrowDropDown";

import NavigationForm from "./navigation-form";

import { Navigation } from "../types";

interface NavItemProps {
  item: Navigation;
}

export default function NavItem({ item }: NavItemProps) {
  const [expanded, setExpanded] = useState(false);

  const handleExpand = () => {
    setExpanded((prev) => !prev);
  };

  const handleAddItem = () => {};

  return (
    <>
      <MenuItem key={item.id}>
        <ListItemText>{item.name}</ListItemText>

        <IconButton size="small" onClick={handleAddItem}>
          <PlaylistAdd color="action" fontSize="small" />
        </IconButton>

        <IconButton size="small" onClick={handleExpand}>
          <ArrowDropDown color="action" fontSize="small" />
        </IconButton>
      </MenuItem>

      <Collapse in={expanded} timeout="auto" unmountOnExit>
        <NavigationForm onSubmit={handleAddItem} />
      </Collapse>
    </>
  );
}
