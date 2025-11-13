"use client";

import { useCallback, useEffect, useState } from "react";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { capitalize, debounce } from "@mui/material/utils";
import ClickAwayListener from "@mui/material/ClickAwayListener";
import Delete from "@mui/icons-material/Delete";

import FlexBox from "components/flex-box/flex-box";
import useAttributeValue from "./hooks/useAttributeValue";
import { StyledIconButton } from "../styles";

const debounceUpdate = debounce(
  (id: string, handleUpdate: (id: string, data: any) => void, value: string) => {
    handleUpdate(id, { name: value });
  },
  1000
);

export default function AttributeValue({ id, value }: { id: string; value: string }) {
  const [isEditing, setIsEditing] = useState(false);
  const [attrValue, setAttrValue] = useState(value);

  const { handleDeleteAttrValue, handleUpdateAttrValue } = useAttributeValue();

  const handleChange = useCallback(
    (newValue: string) => {
      setAttrValue(newValue);
      debounceUpdate(id, handleUpdateAttrValue, newValue);
    },
    [id, handleUpdateAttrValue]
  );

  useEffect(() => {
    setAttrValue(value);
  }, [value]);

  return (
    <FlexBox key={id} justifyContent="space-between" gap={2} alignItems="start" mt={0.5}>
      {isEditing ? (
        <ClickAwayListener onClickAway={() => setIsEditing(false)}>
          <TextField
            size="small"
            defaultValue={attrValue}
            onChange={(e) => handleChange(e.target.value)}
          />
        </ClickAwayListener>
      ) : (
        <Typography variant="h4" onClick={() => setIsEditing(true)}>
          {capitalize(value)}
        </Typography>
      )}

      <StyledIconButton onClick={handleDeleteAttrValue(id)}>
        <Delete />
      </StyledIconButton>
    </FlexBox>
  );
}
