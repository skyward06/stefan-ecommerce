"use client";

import { useCallback, useState } from "react";
import IconButton from "@mui/material/IconButton";
import Favorite from "@mui/icons-material/Favorite";
import FavoriteBorder from "@mui/icons-material/FavoriteBorder";

export default function FavoriteButton() {
  const [isFavorite, setFavorite] = useState(false);

  const handleFavorite = useCallback(() => {
    setFavorite((state) => !state);
  }, []);

  return (
    <IconButton onClick={handleFavorite}>
      {isFavorite ? (
        <Favorite fontSize="small" color="primary" />
      ) : (
        <FavoriteBorder fontSize="small" />
      )}
    </IconButton>
  );
}
