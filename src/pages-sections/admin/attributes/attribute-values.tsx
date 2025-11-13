"use client";

import Card from "@mui/material/Card";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";

import { FormProvider, TextField } from "components/form-hook";
import AttributeValue from "./attribute-value";
import useEditAttribute from "./hooks/useEditAttribute";
import { Attribute } from "./type";

type Props = Pick<Attribute, "id" | "values">;

export default function AttributeValues({ values, id }: Props) {
  const { methods, isSubmitting, handleSubmitForm } = useEditAttribute(id);

  return (
    <Card className="p-2">
      <div className="mb-1">
        <FormProvider methods={methods} onSubmit={handleSubmitForm}>
          <Stack direction="row" spacing={2} alignItems="start">
            <TextField
              fullWidth
              name="name"
              label="Name"
              color="info"
              size="small"
              placeholder="Size"
            />

            <Button loading={isSubmitting} variant="contained" color="info" type="submit">
              Create
            </Button>
          </Stack>
        </FormProvider>
      </div>

      {/* ATTRIBUTE VALUES */}
      <div>
        {values?.map(({ id, value }) => (
          <AttributeValue key={id} id={id} value={value} />
        ))}
      </div>
    </Card>
  );
}
