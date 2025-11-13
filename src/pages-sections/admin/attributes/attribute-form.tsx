"use client";

import Card from "@mui/material/Card";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import { FormProvider, TextField } from "components/form-hook";
import useCreateAttribute from "./hooks/useCreateAttribute";
import { Attribute } from "./type";

export default function AttributeForm({ attribute }: { attribute?: Attribute }) {
  const { handleSubmitForm, isSubmitting, methods } = useCreateAttribute({ attribute });

  return (
    <Card className="p-2">
      <FormProvider methods={methods} onSubmit={handleSubmitForm}>
        <Stack spacing={3}>
          <TextField
            fullWidth
            name="name"
            label="Name"
            color="info"
            size="medium"
            placeholder="Size"
          />

          {attribute ? null : (
            <TextField
              fullWidth
              name="values"
              label="Values"
              color="info"
              size="medium"
              placeholder="Xl, Lg, Md, Sm"
            />
          )}

          <Button loading={isSubmitting} variant="contained" color="info" type="submit">
            {attribute ? "Update" : "Create"}
          </Button>
        </Stack>
      </FormProvider>
    </Card>
  );
}
