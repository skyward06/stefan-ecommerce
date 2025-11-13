import { OrderStatus, PaymentStatus } from "@prisma/client";
import Product, { ProductVariant } from "./Product.model";

interface DeliveryAddress {
  id: string;
  name: string;
  city: string;
  phone: string;
  country: string;
  zipCode: string;
  address: string;
}

export interface OrderItem {
  id: string;
  price: number;
  quantity: number;
  orderId: string;
  productId: string;
  variantId: string;
  product?: any;
  variant?: any;
}

export default interface Order {
  id: string;
  amount: number;
  userId: string;
  payment?: string;
  paymentMethod?: string;
  deliveryAddressId: string;
  createdAt: Date;
  deliverAt?: Date;
  isDelivered: boolean;
  items: OrderItem[];
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  deliveryAddress: DeliveryAddress;
}
