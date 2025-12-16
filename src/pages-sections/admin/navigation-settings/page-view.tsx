"use client";

import { useCallback, useState } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

import useToast from "hooks/useToast";
import { NavigationForm } from "./navigation-form";
import { SortableTree, type TreeItems } from "./tree";

import { HEADER_KEYS } from "utils/constants";
import { createSettings, updateSettings } from "services/settings";

interface Props {
  id?: string | null;
  data?: string | null;
}

export function NavigationSettingsPageView({ id, data }: Props) {
  const { successToast, errorToast } = useToast();

  const [items, setItems] = useState<TreeItems>(data ? JSON.parse(data) : []);

  const handleUpdateItems = useCallback((items: TreeItems) => {
    setItems(items);
  }, []);

  const handleSubmit = useCallback((name: string, url?: string) => {
    const newItem = {
      name,
      url: url || "#",
      id: Date.now().toString(),
      children: []
    };

    setItems((items) => [...items, newItem]);
  }, []);

  const handleSaveMenu = useCallback(async () => {
    try {
      if (id) {
        await updateSettings(id, {
          value: JSON.stringify(items)
        });
      } else {
        await createSettings({
          name: HEADER_KEYS.navigation,
          value: JSON.stringify(items)
        });
      }

      successToast("Menu saved successfully");
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Failed to save menu";
      errorToast(errorMessage);
    }
  }, [id, errorToast, items, successToast]);

  return (
    <div className="pt-2 pb-2">
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <Card>
            <Typography variant="h4" pt={2} pb={1} px={2}>
              Navigations
            </Typography>

            <NavigationForm onSubmit={handleSubmit} />
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 6, lg: 8 }}>
          <SortableTree items={items} onUpdateItems={handleUpdateItems} />

          {items.length > 0 && (
            <Box mt={4} textAlign="end">
              <Button variant="contained" color="primary" onClick={handleSaveMenu}>
                Save Menu
              </Button>
            </Box>
          )}
        </Grid>
      </Grid>
    </div>
  );
}
