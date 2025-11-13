export default interface Cart {
  items: CartItem[];
  sessionId?: string;
  totalItems: number;
}
export interface CartItem {
  id: string;
  price: number;
  quantity: number;
  productId: string;
  variant: string | null;
  variantId: string | null;
  product: CartProduct;
}

interface CartProduct {
  id: string;
  name: string;
  slug: string;
  thumbnail: string;
  images: string[];
}
