export interface Attribute {
  id: string;
  name: string;
  slug: string;
  values: { id: string; value: string }[];
}

export interface Item {
  name: string;
  id: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  unit: string;
  price: number;
  quantity: number;
  images: string[];
  brandId: string | null;
  salePrice: number | null;
  categoryId: string | null;
  manufacturerId: string | null;
  sku: string;
  description: string;
  isNew: boolean;
  isFeatured: boolean;
  flashDeals: boolean;
  isPublished: boolean;
  variants: Variant[];
  attributeIDs: string[];
  attributeValues: { id: string; attributeId: string }[];
  seoTitle: string | null;
  seoDescription: string | null;
  seoKeywords: string | null;
}

interface Variant {
  id: string;
  sku: string;
  name: string;
  price: number;
  quantity: number;
}
