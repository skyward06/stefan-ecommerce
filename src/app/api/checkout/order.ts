import { PaymentMethod } from "@prisma/client";

import prisma from "lib/prisma";
import { APIError } from "lib/errors";
import { generateOrderId } from "lib/helpers";
import { PaymentService } from "./payment";
import { OrderItem } from "./types";

interface CreateOrderData {
  userId: string;
  items: OrderItem[];
  customerEmail: string;
  shippingRateId: string;
  shippingMethodId: string;
  deliveryAddressId: string;
  paymentMethod: PaymentMethod;
  metadata?: Record<string, any>;
}

interface CreateShopOrdersData {
  userId: string;
  deliveryAddressId: string;
  // shopOrders: Map<string, OrderItem[]>;
  items: OrderItem[];
  shippingRate: { id: string; rate: number };
  shippingMethod: { id: string; name: string };
}

interface ProcessOrderPaymentData {
  userId: string;
  customerEmail: string;
  order: any;
  items: OrderItem[];
  paymentMethod: PaymentMethod;
  shippingRate: { id: string; rate: number };
  shippingMethod: { id: string; name: string };
  metadata?: Record<string, any>;
}

export class OrderService {
  private paymentService: PaymentService;

  constructor() {
    this.paymentService = new PaymentService();
  }

  async createOrder(orderData: CreateOrderData) {
    const {
      userId,
      items,
      metadata,
      paymentMethod,
      customerEmail,
      shippingRateId,
      shippingMethodId,
      deliveryAddressId
    } = orderData;

    // Validate items and calculate totals
    const validatedItems = await this.validateItems(items);

    // Validate delivery address
    await this.validateAddress(deliveryAddressId, userId);

    // Validate shipping method and rate
    const { shippingRate, shippingMethod } = await this.validateShippingMethod(
      shippingMethodId,
      shippingRateId
    );

    // Process order
    const order = await this.processOrder({
      userId,
      items,
      shippingRate,
      shippingMethod,
      deliveryAddressId
    });

    // Process payment
    const payment = await this.processOrderPayment({
      order,
      userId,
      metadata,
      paymentMethod,
      customerEmail,
      shippingRate,
      shippingMethod,
      items: validatedItems
    });

    return { order, payment };
  }

  // Validate the user delivery address
  private async validateAddress(addressId: string, userId: string) {
    const address = await prisma.address.findUnique({
      where: { id: addressId, userId }
    });

    if (!address) {
      throw new APIError("Address not found", 404);
    }

    return address;
  }

  private async validateShippingMethod(shippingMethodId: string, shippingRateId: string) {
    // Validate shipping method
    const shippingMethod = await prisma.shippingMethod.findUnique({
      where: { id: shippingMethodId },
      select: { id: true, name: true }
    });

    if (!shippingMethod) {
      throw new APIError("Shipping method not found", 404);
    }

    // Validate shipping rate
    const shippingRate = await prisma.shippingRate.findUnique({
      where: { id: shippingRateId, shippingMethodId },
      select: { rate: true, id: true }
    });

    if (!shippingRate) {
      throw new APIError("Shipping rate not found", 404);
    }

    return { shippingMethod, shippingRate };
  }

  // Validate the all user ordered items and their quantity
  private async validateItems(items: OrderItem[]) {
    const productIds = items.map((item) => item.productId);
    const variantIds = items
      .filter((item) => item.variantId)
      .map((item) => item.variantId!);

    const products = await prisma.product.findMany({
      where: { id: { in: productIds } },
      select: {
        id: true,
        price: true,
        shopId: true,
        quantity: true,
        salePrice: true
      }
    });

    const variants = await prisma.productVariant.findMany({
      where: { id: { in: variantIds } },
      select: {
        id: true,
        price: true,
        quantity: true
      }
    });

    const productsMap = new Map(products.map((p) => [p.id, p]));
    const variantsMap = new Map(variants.map((v) => [v.id, v]));

    // Validate each item
    for (const item of items) {
      const product = productsMap.get(item.productId);

      if (!product) {
        throw new APIError(`Product not found: ${item.productId}`, 400);
      }

      if (item.variantId) {
        const variant = variantsMap.get(item.variantId);

        if (!variant) {
          throw new APIError(`Variant not found: ${item.variantId}`, 400);
        }

        if (variant.quantity < item.quantity) {
          throw new APIError(`Insufficient variant quantity: ${item.variantId}`, 400);
        }

        if (variant.price !== item.price) {
          throw new APIError(`Variant price has changed: ${item.variantId}`, 400);
        }
      } else {
        if ((product.quantity || 0) < item.quantity) {
          throw new APIError(`Insufficient product quantity: ${item.productId}`, 400);
        }

        const price = product.salePrice || product.price;
        if (price !== item.price) {
          throw new APIError(`Product price has changed: ${item.productId}`, 400);
        }
      }
    }

    return items;
  }

  // Group the products/items by shop
  // private async groupItemsByShop(items: OrderItem[]) {
  //   const shopOrders = new Map<string, OrderItem[]>();

  //   for (const item of items) {
  //     const product = await prisma.product.findUnique({
  //       where: { id: item.productId },
  //       select: { shopId: true }
  //     });

  //     if (!product?.shopId) {
  //       throw new APIError(`Product ${item.productId} has no associated shop`, 400);
  //     }

  //     const shopId = product.shopId;

  //     if (shopOrders.has(shopId)) {
  //       shopOrders.get(shopId)!.push(item);
  //     } else {
  //       shopOrders.set(shopId, [item]);
  //     }
  //   }

  //   return shopOrders;
  // }

  private async processOrder({
    userId,
    items,
    shippingRate,
    shippingMethod,
    deliveryAddressId
  }: CreateShopOrdersData) {
    const totalAmount = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

    const order = await prisma.order.create({
      data: {
        userId,
        deliveryAddressId,
        status: "PENDING",
        subTotal: totalAmount,
        orderId: generateOrderId(),
        shippingRateId: shippingRate.id,
        shippingMethodId: shippingMethod.id,
        totalAmount: totalAmount + shippingRate.rate,
        items: {
          createMany: {
            data: items.map((item) => ({
              price: item.price,
              quantity: item.quantity,
              productId: item.productId,
              variantId: item.variantId
            }))
          }
        }
      }
    });

    return order;
  }

  private async processOrderPayment({
    items,
    order,
    userId,
    metadata,
    paymentMethod,
    customerEmail,
    shippingRate,
    shippingMethod
  }: ProcessOrderPaymentData) {
    return await this.paymentService.processPayment({
      items,
      order,
      customerEmail,
      paymentMethod,
      userId,
      shippingRate,
      shippingMethod,
      metadata
    });
  }

  async confirmPayment(orderId: string, transactionId: string) {
    const order = await prisma.order.findUnique({
      where: { id: orderId },
      select: {
        id: true,
        payment: {
          select: {
            id: true
          }
        }
      }
    });

    if (!order) {
      throw new APIError("Order not found", 404);
    }

    // Update payment status
    await prisma.$transaction([
      prisma.payment.update({
        where: { orderId },
        data: { status: "PAID", transactionId }
      }),
      prisma.order.update({
        where: { id: orderId },
        data: { status: "COMPLETE" }
      })
    ]);

    // Update product quantities
    await this.updateProductQuantities(orderId);

    return order;
  }

  private async updateProductQuantities(orderId: string) {
    const orderItems = await prisma.orderItem.findMany({
      where: { orderId },
      include: { product: true, variant: true }
    });

    const updatePromises = orderItems.map((item) => {
      return prisma.product.update({
        where: { id: item.productId },
        data: {
          quantity: { decrement: item.quantity },
          // Variant quantity update
          ...(item.variantId && {
            variants: {
              update: {
                where: { id: item.variantId },
                data: { quantity: { decrement: item.quantity } }
              }
            }
          })
        }
      });
    });

    await Promise.all(updatePromises);
  }

  // async createPayoutsForOrder(orderId: string) {
  //   const order = await prisma.order.findUnique({
  //     where: { id: orderId },
  //     include: {
  //       payment: {
  //         include: { shop: true }
  //       }
  //     }
  //   });

  //   if (!order) {
  //     throw new APIError("Order not found", 404);
  //   }

  //   const payouts = [];

  //   if (order.payment && order.payment?.status === "PAID" && order.payment.shopId) {
  //     const netAmount = (order.payment.amount || 0) - (order.payment.platformFee || 0);

  //     const payoutResult = await this.paymentService.createPayout({
  //       shopId: order.payment.shopId,
  //       paymentId: order.payment.id,
  //       amount: netAmount,
  //       currency: "USD",
  //       payoutMethod: order.payment.shop?.stripeUserId ? "STRIPE" : "BANK_TRANSFER"
  //     });

  //     payouts.push(payoutResult);
  //   }

  //   return payouts;
  // }
}
