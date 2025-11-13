export interface Review {
  id: string;
  rating: number;
  comment: string;
  createdAt: Date;
  user: {
    image: string;
    lastName: string;
    firstName: string;
  };
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  rating: number;
  quantity: number;
  salePrice: number;
  categoryId: string;
  description: string;
  images: string[];
  attributeIDs: string[];
  attributeValueIDs: string[];
  shop: Shop;
  brand: Brand;
  reviews: Review[];
  variants: Variant[];
  attributes: Attribute[];
  attributeValues: AttributeValue[];
}

export interface Variant {
  id: string;
  name: string;
  price: number;
  quantity: number;
  attributes: Attribute[];
  attributeValues: AttributeValue[];
}

export interface Attribute {
  id: string;
  name: string;
  values: AttributeValue[];
}

export interface AttributeValue {
  id: string;
  value: string;
  attributeId: string;
}

export interface Brand {
  name: string;
  slug: string;
}

export interface Shop {
  name: string;
  slug: string;
}
