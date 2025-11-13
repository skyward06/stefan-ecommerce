import Brand from "./Brand.model";
import Category from "./Category.model";
import Attribute from "./Attribute.model";
import AttributeValue from "./AttributeValue.model";

export interface ProductVariant {
  id: string;
  name: string;
  price: number;
  quantity: number;
  productId: string;
  attributes?: Attribute[];
  attributeValues?: AttributeValue[];
}

export default interface Product {
  id: string;
  name: string;
  slug: string;
  unit: string;
  price: number;
  thumbnail: string;
  quantity: number;
  description: string;
  shortDescription?: string;
  userId: string;
  brandId?: string;
  categoryId?: string;
  shopId?: string;
  rating: number;
  priceRangeId?: string;
  isPublished: boolean;
  isNew: boolean;
  isFeatured: boolean;
  shop?: any;
  brand?: Brand;
  category: Category;
  reviews: any[];
  variants: ProductVariant[];
  attributes: Attribute[];
  attributeValues: AttributeValue[];
  attributeValueIDs: string[];
}
