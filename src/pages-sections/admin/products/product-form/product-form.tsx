"use client";

import { Controller } from "react-hook-form";
import isEmpty from "lodash/isEmpty";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";

import { Editor } from "components/editor";
import { FormProvider, TextField, Checkbox, AutocompleteBox } from "components/form-hook";

import { useProductForm } from "./use-product-form";
import { UploadImages } from "./product-images";
import { VariationTable } from "./product-variation";
import { AttributeSelect, AttributeValuesSelect } from "./product-attribute";

import type { Attribute, Item, Product } from "./types";

interface Props {
  brands: Item[];
  categories: Item[];
  manufacturers: Item[];
  attributes: Attribute[];
  product?: Product;
}

export default function ProductForm({
  brands,
  product,
  attributes,
  categories,
  manufacturers
}: Props) {
  const { handleSubmitForm, isSubmitting, methods } = useProductForm({ product });

  const isEmptyAttributeValue = isEmpty(methods.watch("attributeValues"));

  return (
    <Card className="p-3">
      <FormProvider methods={methods} onSubmit={handleSubmitForm}>
        <Grid container spacing={3}>
          {/* NAME FIELD */}
          <Grid size={12}>
            <TextField
              fullWidth
              name="name"
              label="Name"
              size="medium"
              placeholder="Name"
            />
          </Grid>

          {/* CATEGORY SELECT */}
          <Grid size={{ md: 4, sm: 6, xs: 12 }}>
            <AutocompleteBox
              options={categories}
              name="category"
              label="Select Category"
            />
          </Grid>

          {/* BRAND SELECT */}
          <Grid size={{ md: 4, sm: 6, xs: 12 }}>
            <AutocompleteBox options={brands} name="brand" label="Select Brand" />
          </Grid>

          {/* MANUFACTURER SELECT */}
          <Grid size={{ md: 4, sm: 6, xs: 12 }}>
            <AutocompleteBox
              options={manufacturers}
              name="manufacturer"
              label="Select Manufacturer"
            />
          </Grid>

          {/* SKU FIELD */}
          <Grid size={{ md: 4, sm: 6, xs: 12 }}>
            <TextField fullWidth size="medium" name="sku" label="SKU" />
          </Grid>

          {/* UNIT FIELD */}
          <Grid size={{ md: 4, sm: 6, xs: 12 }}>
            <TextField
              fullWidth
              name="unit"
              label="Unit"
              size="medium"
              placeholder="PC, Liter, KG"
            />
          </Grid>

          {/* IMAGE UPLOAD BOX */}
          <Grid size={12}>
            <UploadImages />
          </Grid>

          {/* DESCRIPTION FIELD */}
          <Grid size={12}>
            <Controller
              name="description"
              control={methods.control}
              render={({ field }) => (
                <Editor
                  value={field.value}
                  onBlur={field.onBlur}
                  onChange={field.onChange}
                />
              )}
            />
          </Grid>

          {/* REGULAR PRICE FIELD */}
          <Grid size={{ sm: 4, xs: 12 }}>
            <TextField
              fullWidth
              name="price"
              size="medium"
              label="Regular Price"
              onChange={(e) => {
                const price = +e.target.value;
                if (isNaN(price)) return;
                methods.setValue("price", price);
              }}
            />
          </Grid>

          {/* SALES PRICE FIELD */}
          <Grid size={{ sm: 4, xs: 12 }}>
            <TextField
              fullWidth
              size="medium"
              name="salePrice"
              label="Sale Price"
              onChange={(e) => {
                const price = +e.target.value;
                if (isNaN(price)) return;
                methods.setValue("salePrice", price);
              }}
            />
          </Grid>

          {/* QUANTITY FIELD */}
          <Grid size={{ sm: 4, xs: 12 }}>
            <TextField
              fullWidth
              size="medium"
              name="quantity"
              label="Quantity"
              onChange={(e) => {
                const value = +e.target.value;
                if (isNaN(value)) return;
                methods.setValue("quantity", value);
              }}
            />
          </Grid>

          {/* ATTRIBUTE SELECT TEXT FIELD */}
          {product && <AttributeSelect attributes={attributes} />}

          {/* ATTRIBUTE VALUE SELECT TEXT FIELDS */}
          {product && <AttributeValuesSelect attributes={attributes} />}

          {/* PRODUCT VARIATION TABLE */}
          {!isEmptyAttributeValue && <VariationTable />}

          {/* SEO TITLE FIELD */}
          <Grid size={12}>
            <TextField
              fullWidth
              size="medium"
              name="seoTitle"
              label="SEO Title"
              helperText="11 of 70 characters used"
            />
          </Grid>

          {/* SEO DESCRIPTION FIELD */}
          <Grid size={12}>
            <TextField
              rows={3}
              multiline
              fullWidth
              size="medium"
              name="seoDescription"
              label="SEO Description"
              helperText="10 of 160 characters used"
            />
          </Grid>

          {/* SEO KEYWORDS FIELD */}
          <Grid size={12}>
            <TextField
              fullWidth
              size="medium"
              name="seoKeywords"
              label="SEO Keywords"
              placeholder="Keyword1, Keyword2, Keyword3"
            />
          </Grid>

          <Grid size={12}>
            <Stack alignItems="flex-start">
              <Checkbox name="isNew" label="Add To New" />
              <Checkbox name="isFeatured" label="Add To Featured" />
              <Checkbox name="isPublished" label="Publish" />
              <Checkbox name="flashDeals" label="Add To Flash Deals" />
            </Stack>
          </Grid>

          {/* SUBMIT BUTTON */}
          <Grid size={12}>
            <Button loading={isSubmitting} variant="contained" color="info" type="submit">
              Save product
            </Button>
          </Grid>
        </Grid>
      </FormProvider>
    </Card>
  );
}
