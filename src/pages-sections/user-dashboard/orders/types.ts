export interface Order {
  id: string;
  status: string;
  createdAt: Date;
  totalAmount: number;
  payment: { status: string };
}

export interface OrderDetails {
  id: string;
  status: string;
  createdAt: Date;
  updatedAt: Date;
  deliveredAt?: Date;
  taxFee: number;
  subTotal: number;
  deliveryFee: number;
  totalAmount: number;
  isDelivered: boolean;
  items: OrderItem[];
  deliveryAddress: DeliveryAddress;
  payment: { status: string; paymentMethod: string; transactionId: string };
  shippingRate: { rate: number } | null;
  shippingMethod: { name: string } | null;
}

export interface Review {
  id: string;
  rating: number;
  userId: string;
  comment: string;
  createdAt: Date;
  productId: string;
}

export interface OrderItem {
  id: string;
  price: number;
  quantity: number;
  productId: string;
  variantId: string;
  variant: {
    id: string;
    name: string;
    price: number;
  };
  product: {
    slug: string;
    name: string;
    images: string[];
    reviews: Review[];
  };
}

export interface DeliveryAddress {
  name: string;
  phone: string;
  addressLine: string;
  city: { id: string; name: string };
  state: { id: string; name: string };
  country: { id: string; name: string };
}
