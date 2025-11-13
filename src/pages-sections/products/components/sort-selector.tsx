import { memo, useMemo } from "react";

import MenuItem from "@mui/material/MenuItem";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";

import { SORT_OPTIONS } from "utils/constants";

// ==============================================================
interface Props {
  value: string;
  onChange: (value: string) => void;
}
// ==============================================================

const SortSelector = memo(({ value, onChange }: Props) => {
  const sortOptions = useMemo(
    () =>
      SORT_OPTIONS.map((item) => (
        <MenuItem value={item.value} key={item.value}>
          {item.label}
        </MenuItem>
      )),
    []
  );

  return (
    <div className="sort-by">
      <Typography noWrap color="grey.600" variant="body1">
        Sort by:
      </Typography>

      <TextField
        select
        fullWidth
        size="small"
        value={value}
        variant="outlined"
        placeholder="Sort by"
        onChange={(e) => onChange(e.target.value)}
        sx={{ flex: "1 1 0", minWidth: "150px" }}
        aria-label="Sort products"
      >
        {sortOptions}
      </TextField>
    </div>
  );
});

SortSelector.displayName = "SortSelector";

export default SortSelector;
