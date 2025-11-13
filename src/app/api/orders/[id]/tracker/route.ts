import prisma from "lib/prisma";
import { APIError, handleAPIError } from "lib/errors";
import { checkUserLoggedIn } from "app/api/check-user-role";
import { NextRequest } from "next/server";
import { OrderStatus, PaymentStatus } from "@prisma/client";
import { IDParams } from "app/api/types";

// import { orderTrackingValidationSchema } from "./schema";
// import { OrderTrackingPayload } from "./types";

// export async function POST(req: Request) {
//   try {
//     const user = await checkUserLoggedIn();
//     if (!user) {
//       throw new APIError("Unauthorized Access!", 401);
//     }

//     const body: OrderTrackingPayload = await req.json();
//     const validation = orderTrackingValidationSchema.safeParse(body);

//     if (!validation.success) {
//       const errors = validation.error.issues.map((issue) => issue.message);
//       throw new APIError(errors[0]);
//     }

//     const { orderId, email } = body;

//     const order = await prisma.order.findFirst({
//       where: {
//         id: orderId,
//         ...(user.role === "CUSTOMER" && {
//           userId: user.id
//         }),
//         ...(email && {
//           user: { email }
//         })
//       },
//       include: {
//         user: {
//           select: {
//             firstName: true,
//             lastName: true,
//             email: true
//           }
//         },
//         deliveryAddress: true,
//         items: {
//           include: {
//             product: {
//               select: {
//                 name: true,
//                 images: true,
//                 slug: true
//               }
//             },
//             variant: {
//               select: {
//                 name: true,
//                 sku: true
//               }
//             }
//           }
//         },
//         payment: {
//           select: {
//             status: true,
//             paymentMethod: true,
//             transactionId: true,
//             amount: true
//           }
//         },
//         shop: {
//           select: {
//             name: true,
//             logo: true
//           }
//         }
//       }
//     });

//     if (!order) {
//       throw new APIError("Order not found", 404);
//     }

//     const trackingTimeline = generateTrackingTimeline(order);

//     return Response.json({
//       success: true,
//       data: {
//         order,
//         tracking: trackingTimeline
//       }
//     });
//   } catch (error) {
//     return handleAPIError(error);
//   }
// }

export async function GET(req: NextRequest, { params }: IDParams) {
  try {
    const { id: orderId } = await params;

    const email = req.nextUrl.searchParams.get("email");

    if (!orderId) {
      throw new APIError("Order ID is required", 400);
    }

    const order = await prisma.order.findFirst({
      where: {
        id: orderId,
        ...(email && { user: { email } })
      },
      select: {
        status: true,
        createdAt: true,
        updatedAt: true,
        deliveredAt: true,
        payment: {
          select: {
            status: true,
            createdAt: true
          }
        }
      }
    });

    if (!order) {
      throw new APIError("Order not found", 404);
    }

    const trackingTimeline = generateTrackingTimeline(order);

    return Response.json({
      success: true,
      data: trackingTimeline
    });
  } catch (error) {
    return handleAPIError(error);
  }
}

interface timelineOptions {
  status: OrderStatus;
  createdAt: Date;
  updatedAt: Date;
  deliveredAt: Date | null;
  payment: { status: PaymentStatus; createdAt: Date } | null;
}

function generateTrackingTimeline(order: timelineOptions) {
  const timeline = [];

  // Order Placed
  timeline.push({
    isCompleted: true,
    status: OrderStatus.PENDING,
    title: "Order Placed",
    description: "Your order has been successfully placed",
    timestamp: order.createdAt,
    icon: "shopping-cart"
  });

  // Payment Confirmed
  if (order.payment?.status === "PAID") {
    timeline.push({
      isCompleted: true,
      status: OrderStatus.COMPLETE,
      title: "Payment Confirmed",
      description: "Payment has been received and confirmed",
      timestamp: order.payment?.createdAt || order.createdAt,
      icon: "payment"
    });
  }

  // Order Processing
  if (
    ["COMPLETE", "PROCESSING", "SHIPPED", "OUT_FOR_DELIVERY", "DELIVERED"].includes(
      order.status
    )
  ) {
    timeline.push({
      status: OrderStatus.PROCESSING,
      title: "Order Processing",
      description: "Your order is being prepared for shipping",
      timestamp: order.updatedAt,
      isCompleted: ["PROCESSING", "SHIPPED", "OUT_FOR_DELIVERY", "DELIVERED"].includes(
        order.status
      ),
      icon: "package"
    });
  }

  // Order Shipped
  if (["SHIPPED", "OUT_FOR_DELIVERY", "DELIVERED"].includes(order.status)) {
    timeline.push({
      status: OrderStatus.SHIPPED,
      title: "Order Shipped",
      description: "Your order has been shipped and is on its way",
      timestamp: order.updatedAt,
      isCompleted: true,
      icon: "truck"
    });
  }

  // Out for Delivery
  if (["OUT_FOR_DELIVERY", "DELIVERED"].includes(order.status)) {
    timeline.push({
      status: OrderStatus.OUT_FOR_DELIVERY,
      title: "Out for Delivery",
      description: "Your order is out for delivery",
      timestamp: order.updatedAt,
      isCompleted: order.status === "DELIVERED",
      icon: "delivery"
    });
  }

  // Delivered
  if (order.status === "DELIVERED") {
    timeline.push({
      status: OrderStatus.DELIVERED,
      title: "Delivered",
      description: "Your order has been successfully delivered",
      timestamp: order.deliveredAt || order.updatedAt,
      isCompleted: true,
      icon: "check-circle"
    });
  }

  // Cancelled
  if (order.status === "CANCELLED") {
    timeline.push({
      status: OrderStatus.CANCELLED,
      title: "Order Cancelled",
      description: "Your order has been cancelled",
      timestamp: order.updatedAt,
      isCompleted: true,
      icon: "cancel"
    });
  }

  return timeline;
}
